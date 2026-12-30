import type { Lang } from "./content";

type Lines = [string, string][];
export type ValueFrame = {
  line: number;
  text: string;
  values: Record<string, number | null>;
  output: number | null;
  calculation?: string;
};

type Slider = { label: string; initial: number; max: number };
export type Experiment = {
  inputs: [Slider, Slider];
  guide: (lang: Lang, end: number) => string;
  trace: (lines: Lines, lang: Lang, first: number, second: number) =>
    { lines: Lines; frames: ValueFrame[] };
};

// Match the statements, not the position of each language's setup code.
function statement(lines: Lines, pattern: RegExp) {
  const index = lines.findIndex(([source]) => pattern.test(source));
  if (index < 0) throw new Error("The example has changed. Cannot find the next step.");
  return index;
}

export function recursionLine(lines: Lines, call: boolean, n: number) {
  return statement(lines, call
    ? /\bfact\(n[: )]|fact\(int n/
    : n <= 1 ? /\bif\s*\(?n\s*<=\s*1/ : /n \* fact/);
}

const loops: Experiment = {
  inputs: [
    { label: "Start", initial: 1, max: 12 },
    { label: "End", initial: 3, max: 12 },
  ],
  guide: (lang, end) => {
    const stop = lang === "python"
      ? `Python stops before ${end + 1}, so the last number it can add is ${end}.`
      : lang === "rust"
        ? "The equals sign in ..= includes the end number."
        : "The test i <= " + end + " asks if i is still small enough to use.";
    return "Each turn takes one number, i, and adds it to total. " + stop +
      " If Start is bigger than End, there are no turns.";
  },
  trace(source, lang, start, end) {
    const init = statement(source, /total\s*:?=\s*0/);
    const loop = statement(source, /^\s*for\b/);
    const add = statement(source, /total\s*\+=\s*i/);
    const print = statement(source, /(print|cout).*total/i);
    const headers = {
      python: `for i in range(${start}, ${end + 1}):`,
      go: `for i := ${start}; i <= ${end}; i++ {`,
      rust: `for i in ${start}..=${end} {`,
      java: `for (int i = ${start}; i <= ${end}; i++) {`,
      cpp: `for (int i = ${start}; i <= ${end}; i++) {`,
    };
    const lines: Lines = source.map(([line, note], index) => [
      index === loop ? line.replace(/for\b.*/, headers[lang]) : line, note,
    ]);
    const frames: ValueFrame[] = [];
    let total = 0;
    let i: number | null = null;
    function step(line: number, text: string, calculation?: string) {
      frames.push({ line, text, values: { i, total }, output: line === print ? total : null, calculation });
    }

    step(init, "Start with a total of 0.");
    for (let next = start; next <= end; next++) {
      i = next;
      step(loop, `Use ${i} for this turn.`);
      const before = total;
      total += i;
      step(add, `Add ${i} to ${before}. The total is now ${total}.`, `${before} + ${i} = ${total}`);
    }

    // Python keeps the last value. Java and Go test one more number.
    if (lang === "java" || lang === "go") i = Math.max(start, end + 1);
    if (lang === "rust") i = null;
    step(loop, start > end ? "Start is bigger than End. Skip the loop."
      : lang === "java" || lang === "go" ? `${i} is bigger than ${end}. Stop the loop.`
      : "There are no more numbers to add.");
    if (lang !== "python") i = null;
    step(print, `Print the final total, ${total}.`);
    return { lines, frames };
  },
};

const variables: Experiment = {
  inputs: [
    { label: "Price", initial: 40, max: 100 },
    { label: "Qty", initial: 2, max: 12 },
  ],
  guide: lang => "Price is the cost of one ticket. Qty is how many tickets you buy. " +
    (lang === "go" ? "Go sets both names on one line. " : "Each line gives one name a value. ") +
    "The star means multiply. Printing the bill leaves both values alone.",
  trace(source, lang, price, qty) {
    const assignPrice = statement(source, /\bprice(?:, qty)?\s*:?=/);
    const assignQty = statement(source, /\bqty\s*:?=/);
    const print = statement(source, /price \* qty/);
    const lines: Lines = source.map(([line, note], index) => {
      if (index === assignPrice) line = line.replace(/\d+(, \d+)?/, lang === "go" ? price + ", " + qty : String(price));
      else if (index === assignQty) line = line.replace(/\d+/, String(qty));
      return [line, note];
    });
    const frames: ValueFrame[] = [];
    if (lang === "go") {
      frames.push({ line: statement(source, /func main/), values: { price: null, qty: null },
        output: null, text: "Start the program. Both boxes are empty." });
    } else {
      frames.push({ line: assignPrice, values: { price, qty: null },
        output: null, text: `Put ${price} in price for one ticket.` });
    }
    frames.push({ line: assignQty, values: { price, qty }, output: null,
      text: lang === "go" ? `Set price to ${price} and qty to ${qty} together.` : `Put ${qty} in qty. The price stays at ${price}.` });
    frames.push({ line: print, values: { price, qty }, output: price * qty,
      calculation: `${price} × ${qty} = ${price * qty}`,
      text: `Multiply ${price} by ${qty} and print ${price * qty}.` });
    return { lines, frames };
  },
};

const visualizers = {
  "tuples-and-sets": "flow",
  "modules": "flow",
  "files": "flow",
  "comprehensions": "flow",
  "closures": "flow",
  "context-managers": "flow",
  "async": "flow",
  "pointers": "flow",
  "structs-and-interfaces": "flow",
  "methods": "flow",
  "embedding": "flow",
  "errors": "flow",
  "defer": "flow",
  "panic-and-recover": "flow",
  "mutex-and-waitgroup": "flow",
  "select": "flow",
  "context": "flow",
  "testing": "flow",
  "arrays": "flow",
  "lists-and-dictionaries": "flow",
  "constructors": "flow",
  "encapsulation": "flow",
  "inheritance": "flow",
  "method-overloading": "flow",
  "method-overriding": "flow",
  "abstraction": "flow",
  "interfaces": "flow",
  "exceptions": "flow",
  "generics": "flow",
  "lambdas": "flow",
  "streams": "flow",
  recursion: "recursion", loops, variables,
  generators: "flow", decorators: "flow", static: "flow", polymorphism: "flow", threads: "flow",
  functions: "flow", switch: "flow", match: "flow",
  conditions: "flow", oop: "flow", concurrency: "flow", borrowing: "flow",
} as const;
const supported: Record<string, Lang[]> = {
  "tuples-and-sets": ["python"],
  "modules": ["python", "rust"],
  "files": ["python"],
  "comprehensions": ["python"],
  "closures": ["python", "rust"],
  "context-managers": ["python"],
  "async": ["python"],
  "pointers": ["go"],
  "structs-and-interfaces": ["go"],
  "methods": ["go"],
  "embedding": ["go"],
  "errors": ["go"],
  "defer": ["go"],
  "panic-and-recover": ["go"],
  "mutex-and-waitgroup": ["go"],
  "select": ["go"],
  "context": ["go"],
  "testing": ["go"],
  "arrays": ["java"],
  "lists-and-dictionaries": ["java", "rust", "go", "python"],
  "constructors": ["java", "python"],
  "encapsulation": ["java", "python"],
  "inheritance": ["java", "python"],
  "method-overloading": ["java"],
  "method-overriding": ["java", "python"],
  "abstraction": ["java", "python"],
  "interfaces": ["java"],
  "exceptions": ["java", "python"],
  "generics": ["java", "rust", "go"],
  "lambdas": ["java"],
  "streams": ["java"],
  generators: ["python"], decorators: ["python"],
  static: ["java"], polymorphism: ["java", "python"], threads: ["java", "python"],
  switch: ["go", "java"], match: ["python", "rust"], oop: ["java", "python"],
  concurrency: ["python", "go"], borrowing: ["rust"],
};
// C++ topics with their own scenes in app/_ui/visuals/cpp.tsx.
const cpp = new Set(["references", "pointers", "memory", "lists-and-dictionaries", "sets", "iterators", "algorithms",
  "strings", "conditions", "switch", "arrays", "functions", "oop", "constructors", "encapsulation", "inheritance", "method-overloading", "method-overriding", "polymorphism", "abstraction", "templates", "exceptions", "lambdas", "smart-pointers", "threads"]);
// Rust topics with their own scenes in app/_ui/visuals/rust.tsx.
const rust = new Set(["strings", "ownership", "slices", "lists-and-dictionaries", "structs", "enums", "option-and-result",
  "traits", "generics", "lifetimes", "closures", "iterators", "modules", "smart-pointers", "threads"]);
export function visualizerFor(topic: string, language?: Lang) {
  // C++ has its own scenes, plus the shared value and call stack players.
  if (language === "cpp") {
    if (cpp.has(topic)) return "flow";
    if (!["variables", "loops", "recursion"].includes(topic)) return null;
  }
  if (language === "rust" && rust.has(topic)) return "flow";
  if (language && Object.hasOwn(supported, topic) && !supported[topic].includes(language)) return null;
  return Object.hasOwn(visualizers, topic) ? visualizers[topic as keyof typeof visualizers] : null;
}

export function buildTrace(experiment: Experiment, lines: Lines, lang: Lang, first: number, second: number) {
  for (const [index, value] of [first, second].entries()) {
    if (!Number.isInteger(value) || value < 0 || value > experiment.inputs[index].max)
      throw new RangeError("Choose a whole number within the slider limits.");
  }
  return experiment.trace(lines, lang, first, second);
}
