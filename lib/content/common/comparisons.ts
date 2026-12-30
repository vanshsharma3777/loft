import type { Lang } from "../../content";

// C++ joins comparisons in a later phase.
type PerLanguage<T> = Record<Exclude<Lang, "cpp">, T> & Partial<Record<"cpp", T>>;
type Anchor = string | { line: string; inside: string };
type Step = {
  title: string;
  meaning: string;
  match: PerLanguage<Anchor>;
  notes: PerLanguage<string>;
};

export const comparisonTopics = ["variables", "loops", "functions", "recursion"] as const;
export type ComparisonTopic = typeof comparisonTopics[number];

export function hasComparison(id: string): id is ComparisonTopic {
  return comparisonTopics.some(topic => topic === id);
}

const print = {
  python: "uses print to show a value",
  go: "uses Println from the fmt package",
  rust: "uses println! with {} where the value goes",
  java: "uses System.out.println to write a line",
};
const store = {
  python: "uses = and works out the type when the code runs",
  go: "uses := to create a name and work out its type",
  rust: "uses let to create a name that stays fixed by default",
  java: "writes int first to store a whole number",
};
const define = {
  python: "uses def and leaves the input types open",
  go: "uses func and puts the type after each name",
  rust: "uses fn and puts the result type after an arrow",
  java: "uses a static method so main can call it without creating an object",
};
const sendBack = {
  python: "uses return and ends the line without a semicolon",
  go: "uses return to send back the declared int",
  rust: "leaves off the semicolon so the last calculation becomes the answer",
  java: "ends the return statement with a semicolon",
};
const fact = {
  python: "def fact(n):", go: "func fact(n int) int {",
  rust: "fn fact(n: u64) -> u64 {", java: "static int fact(int n) {",
};
const recurse = {
  python: "return n * fact(n - 1)", go: "return n * fact(n-1)",
  rust: "n * fact(n - 1)", java: "return n * fact(n - 1);",
};
const goPair = "price, qty := 40, 2";
const variables = { python: "price = 40", go: goPair, rust: "let price = 40;", java: "int price = 40;" };
const multiply = {
  python: "print(price * qty)", go: "fmt.Println(price * qty)",
  rust: 'println!("{}", price * qty);', java: "System.out.println(price * qty);",
};
const call = {
  python: "result = add(10, 20)", go: "result := add(10, 20)",
  rust: 'println!("Sum: {}", add(10, 20));', java: 'System.out.println("Sum: " + add(10, 20));',
};

// A step names the statement it teaches. One statement can serve two steps.
export const steps: Record<ComparisonTopic, Step[]> = {
  variables: [
    { title: "Set price", meaning: "One ticket costs 40.", match: variables, notes: store },
    { title: "Set quantity", meaning: "The name qty holds the number of tickets.", match: {
      python: "qty = 2", go: goPair, rust: "let qty = 2;", java: "int qty = 2;",
    }, notes: {
      python: "gives qty its own line", go: "pairs the second name with the second value on the same line",
      rust: "starts another let for the second value", java: "declares another int for the count",
    } },
    { title: "Multiply", meaning: "The star multiplies 40 by 2 before the total is shown.", match: multiply,
      notes: { python: "passes the product straight to print", go: "passes the product to Println",
        rust: "puts the product into the {} slot", java: "passes the product to println" } },
    { title: "Print", meaning: "The total is 80 in every version.", match: multiply, notes: print },
  ],
  loops: [
    { title: "Start", meaning: "The total starts at zero before the first turn.", match: {
      python: "total = 0", go: "total := 0", rust: "let mut total = 0;", java: "int total = 0;",
    }, notes: { ...store, rust: "adds mut so the total can change" } },
    { title: "Count", meaning: "The counter visits 1, 2 and 3.", match: {
      python: "for i in range(1, 4):", go: "for i := 1; i <= 3; i++ {",
      rust: "for i in 1..=3 {", java: "for (int i = 1; i <= 3; i++) {",
    }, notes: { python: "stops before 4 because range leaves out the end", go: "checks i <= 3 before each turn",
      rust: "includes 3 because the range ends with ..=3", java: "puts the start, test and change in parentheses" } },
    { title: "Add", meaning: "The += sign adds i to total and saves the result.", match: {
      python: "total += i", go: "total += i", rust: "total += i;", java: "total += i;",
    }, notes: { python: "uses spaces at the start to keep this inside the loop", go: "groups the step inside braces",
      rust: "can change total because it was marked mut", java: "ends this update with a semicolon" } },
    { title: "Print", meaning: "Printing outside the loop shows 6 just once.", match: {
      python: "print(total)", go: "fmt.Println(total)", rust: 'println!("{}", total);', java: "System.out.println(total);",
    }, notes: print },
  ],
  functions: [
    { title: "Define", meaning: "The function add takes two numbers.", match: {
      python: "def add(a, b):", go: "func add(a int, b int) int {",
      rust: "fn add(a: i32, b: i32) -> i32 {", java: "static int add(int a, int b) {",
    }, notes: define },
    { title: "Return", meaning: "The caller gets the sum of a and b.", match: {
      python: "return a + b", go: "return a + b", rust: "a + b",
      java: { line: "return a + b;", inside: "static int add(int a, int b) {" },
    }, notes: sendBack },
    { title: "Call", meaning: "The inputs 10 and 20 give 30.", match: call, notes: {
      python: "stores the answer in result", go: "creates result with := to keep the answer",
      rust: "calls add inside println! to use the answer right away", java: "chooses the whole-number version of add because both inputs are integers",
    } },
    { title: "Print", meaning: "The first sum is the same even when the text differs.", match: {
      ...call, python: "print(result)", go: 'fmt.Println("Sum:", result)',
    }, notes: { python: "prints just the number", go: "prints a label and adds a space before the number",
      rust: "fills the {} after the label", java: "joins the label and number with +" } },
  ],
  recursion: [
    { title: "Define", meaning: "The function fact counts ways to arrange n items.", match: fact, notes: define },
    { title: "Input", meaning: "The name n holds the number of items left.", match: fact, notes: {
      python: "leaves the type open", go: "places int after n to require a whole number",
      rust: "uses u64 to allow only whole numbers from zero up to a limit", java: "places int before n to require a whole number",
    } },
    { title: "Stop", meaning: "When n is 1 or less the function returns 1, so the calls stop.", match: {
      python: "if n <= 1: return 1", go: "if n <= 1 { return 1 }",
      rust: "if n <= 1 { return 1; }", java: "if (n <= 1) return 1;",
    }, notes: { python: "uses a colon to start the action", go: "puts the return inside braces",
      rust: "puts a semicolon after the early return", java: "puts parentheses around the test" } },
    { title: "Repeat", meaning: "Each call subtracts one so it gets closer to the stopping point.", match: recurse,
      notes: { python: "writes n - 1 with spaces", go: "writes n-1 without spaces", rust: "writes n - 1 with spaces", java: "writes n - 1 with spaces" } },
    { title: "Return", meaning: "Each call multiplies n by the answer from the smaller call.", match: recurse, notes: sendBack },
    { title: "Print", meaning: "Starting at 4 gives 4 × 3 × 2 × 1, which is 24.", match: {
      python: "print(fact(4))", go: "fmt.Println(fact(4))", rust: 'println!("{}", fact(4));',
      java: "public static void main(String[] a) { System.out.println(fact(4)); }",
    }, notes: print },
  ],
};

export function matchingLine(step: Step, lang: Lang, lines: [string, string][]) {
  const anchor = step.match[lang]!;
  const text = typeof anchor === "string" ? anchor : anchor.line;
  const matches = lines.flatMap(([line], i) => {
    if (line.trim() !== text) return [];
    if (typeof anchor !== "string") {
      const scope = lines.slice(0, i).reverse().find(([s]) => s.trim().endsWith("{"));
      if (scope?.[0].trim() !== anchor.inside) return [];
    }
    return [i];
  });
  if (matches.length !== 1) throw Error("Check the " + lang + " mapping for " + step.title);
  return matches[0];
}
