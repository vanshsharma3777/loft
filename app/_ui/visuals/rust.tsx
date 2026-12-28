import type { Flow } from "./flows";

// Each step: [code line to highlight, explanation, boxes "label=value|*active=value", which match]
type Step = [RegExp, string, string, number?];
type Spec = {
  guide: string;
  input: [label: string, min: number, max: number, initial: number, find: string, put: (n: number) => string];
  steps: (n: number) => Step[];
  out: (n: number) => string;
};

const boxes = (state: string) => <>{state.split("|").map(part => {
  const active = part.startsWith("*");
  const [label, ...value] = part.replace(/^\*/, "").split("=");
  return <div className="node" data-on={active} key={label}><span>{label}</span><strong key={value.join("=")}>{value.join("=")}</strong></div>;
})}</>;

function make({ guide, input: [label, min, max, initial, find, put], steps, out }: Spec): Flow {
  return {
    guide,
    input: { label, min, max, initial },
    lines: (lines, n) => lines.map(([code, note]) => [code.replace(find, put(n)), note]),
    frames: n => steps(n).map(([at, text, state, occurrence], i, all) =>
      ({ at, text, occurrence, scene: boxes(state), output: i === all.length - 1 ? out(n) : undefined })),
  };
}

const word = (n: number) => "!".repeat(n);

export const rustFlows: Record<string, Flow> = {
  strings: make({ guide: "A String can grow. Change how many marks are added.",
    input: ["Extra marks", 0, 5, 0, '" A1"', n => `" A1${word(n)}"`], out: n => "Dune A1" + word(n),
    steps: n => [[/String::from/, "label owns the text Dune.", "*label=Dune"],
      [/push_str/, "push_str adds to the end of the same text.", `*label=Dune A1${word(n)}`],
      [/println/, "Print the whole text.", `label=Dune A1${word(n)}|*screen=Dune A1${word(n)}`]] }),
  ownership: make({ guide: "Only one name owns a String. Watch it move. Zero leaves the key unnumbered.",
    input: ["Key suffix", 0, 9, 0, '"key"', n => `"key${n || ""}"`], out: n => "key" + (n || ""),
    steps: n => [[/let first/, "first is the only owner.", `*first=key${n || ""}|second=not created`],
      [/let second/, "Ownership moves. first can no longer be used.", `first=moved|*second=key${n || ""}`],
      [/println/, "Print through the new owner.", `first=moved|second=key${n || ""}|*screen=key${n || ""}`]] }),
  slices: make({ guide: "A slice looks at part of an array without copying it.",
    input: ["Second mark", 0, 99, 20, "20,", n => `${n},`], out: n => String(n + 30),
    steps: n => [[/let marks/, "The array holds four marks.", `*marks=[10, ${n}, 30, 40]`],
      [/let middle/, "The slice borrows indexes 1 and 2 only.", `marks=[10, ${n}, 30, 40]|*middle → 1..3=[${n}, 30]`],
      [/println/, `Add ${n} and 30.`, `middle=[${n}, 30]|*screen=${n + 30}`]] }),
  "lists-and-dictionaries": make({ guide: "A vector keeps items in order. A HashMap finds values by key.",
    input: ["Vansh's new score", 0, 100, 96, '"Vansh", 96', n => `"Vansh", ${n}`], out: n => "Vansh " + n,
    steps: n => [[/let mut students/, "Make a vector with three names.", "*students=Vansh, Aman, Rahul"],
      [/students\.push/, "push adds Priya to the end.", "*students=Vansh, Aman, Rahul, Priya"],
      [/students\[0\] =/, "Replace the item at index 0.", "*students=Vansh Sharma, Aman, Rahul, Priya"],
      [/students\.remove/, "Remove index 1. Later items shift left.", "*students=Vansh Sharma, Rahul, Priya"],
      [/marks\.insert\("Rahul"/, "The map now has three name and score pairs.", "students=Vansh Sharma, Rahul, Priya|*marks=Vansh 90, Aman 85, Rahul 88"],
      [/marks\.insert\("Vansh"/, "Inserting an existing key replaces its value.", `*marks=Vansh ${n}, Aman 85, Rahul 88`, 2],
      [/marks\.remove/, "Remove Aman by key.", `*marks=Vansh ${n}, Rahul 88`],
      [/println!\("\{\} \{\}"/, "Print each pair. A HashMap has no fixed order.", `marks=Vansh ${n}, Rahul 88|*screen=Vansh ${n}`]] }),
  structs: make({ guide: "A struct groups fields. A trait lets different types share a method.",
    input: ["Age", 1, 99, 21, "age: 21", n => `age: ${n}`], out: n => `I am ${n} years old.`,
    steps: n => [[/let mut user/, "Create a user with three fields.", `*user=Vansh, ${n}, vansh@example.com|screen=`],
      [/user\.introduce/, "&self lets the method read the user.", `*screen=my name is Vansh, I am ${n}`],
      [/user\.update_email/, "&mut self lets the method change the email.", `*user=Vansh, ${n}, new@example.com`],
      [/send_notification\(&email/, "EmailNotifier answers with its own send.", "*EmailNotifier=Email to new@example.com|SMSNotifier=waiting"],
      [/send_notification\(&sms/, "The same function now uses the SMS version.", "EmailNotifier=sent|*SMSNotifier=SMS to 9876543210"],
      [/send_notification\(&sms/, `Done. The age used above was ${n}.`, "EmailNotifier=sent|SMSNotifier=sent"]] }),
  enums: make({ guide: "A Light is one of two choices. match picks the arm.",
    input: ["Light: 0 red, 1 green", 0, 1, 1, "let light = Light::Green", n => `let light = Light::${n ? "Green" : "Red"}`], out: n => n ? "Go" : "Stop",
    steps: n => [[/let light/, "Choose one variant.", `*light=${n ? "Green" : "Red"}`],
      [/match light/, "Compare light with each arm.", `*light=${n ? "Green" : "Red"}|Red arm=?|Green arm=?`],
      [n ? /Light::Green =>/ : /Light::Red =>/, "Only the matching arm runs.", `${n ? "" : "*"}Red arm=${n ? "skipped" : "Stop"}|${n ? "*" : ""}Green arm=${n ? "Go" : "skipped"}`]] }),
  "option-and-result": make({ guide: "parse gives Ok with a number, or Err.",
    input: ["Text: 0 is bad text", 0, 9, 8, '"8".parse', n => `"${n || "x"}".parse`], out: n => n ? String(n) : "bad input",
    steps: n => [[/let parsed/, "Try to turn the text into a number.", `text="${n || "x"}"|*parsed=${n ? `Ok(${n})` : "Err"}`],
      [/match parsed/, "Check which kind of result came back.", `*parsed=${n ? `Ok(${n})` : "Err"}`],
      [n ? /Ok\(n\) =>/ : /Err\(_\) =>/, n ? "Ok holds the number." : "Err means it was not a number.", `parsed=${n ? `Ok(${n})` : "Err"}|*screen=${n || "bad input"}`]] }),
  traits: make({ guide: "Dog promises to have speak, as the trait asks.",
    input: ["Barks", 1, 4, 1, 'println!("Woof")', n => `println!("${"Woof".repeat(n)}")`], out: n => "Woof".repeat(n),
    steps: n => [[/Dog\.speak/, "Call speak on a Dog.", "*call=Dog.speak()|trait Speak=fn speak"],
      [/impl Speak/, "Rust finds Dog's version of Speak.", "call=Dog.speak()|*impl for Dog=found"],
      [/println/, "Run that method.", `impl for Dog=running|*screen=${"Woof".repeat(n)}`]] }),
  generics: make({ guide: "T is filled in with the type you pass.",
    input: ["First item", 0, 99, 7, "&[7,", n => `&[${n},`], out: n => String(n),
    steps: n => [[/first\(&\[/, "Call first with a list of numbers.", `*items=[${n}, 8, 9]|T=?`],
      [/fn first/, "Rust fills T with the number type.", `items=[${n}, 8, 9]|*T=i32`],
      [/items\[0\]/, "Return the item at index 0.", `items=[${n}, 8, 9]|*result=${n}`],
      [/println/, "Print the result.", `*screen=${n}`]] }),
  lifetimes: make({ guide: "The result borrows one of the inputs, so both must stay alive.",
    input: ["Letters in first word", 1, 9, 3, '"fig"', n => `"${"f".repeat(n)}"`], out: n => n > 6 ? "f".repeat(n) : "banana",
    steps: n => [[/println/, "Lend two words to longer.", `*a → borrowed=${"f".repeat(n)}|b → borrowed=banana`],
      [/a\.len\(\)/, `Compare ${n} with 6.`, `*a length=${n}|*b length=6`],
      [/a\.len\(\)/, "Return a borrow of the longer word. Nothing is copied.", `*result 'a → ${n > 6 ? "a" : "b"}=${n > 6 ? "f".repeat(n) : "banana"}`],
      [/println/, "Print while the words are still alive.", `*screen=${n > 6 ? "f".repeat(n) : "banana"}`]] }),
  closures: make({ guide: "The closure remembers fee from the code around it.",
    input: ["Fee", 0, 20, 5, "fee = 5", n => `fee = ${n}`], out: n => String(20 + n),
    steps: n => [[/let fee/, "Store the fee.", `*fee=${n}`],
      [/let total/, "The closure captures fee. It does not run yet.", `fee=${n}|*total=|price| price + fee`],
      [/total\(20\)/, "Call it. price becomes 20.", `fee=${n}|*price=20|result=${20 + n}`],
      [/println/, "Print the result.", `*screen=${20 + n}`]] }),
  iterators: make({ guide: "Items flow one by one through map, then sum adds them.",
    input: ["Third score", 0, 20, 3, "2, 3]", n => `2, ${n}]`], out: n => String(6 + 2 * n),
    steps: n => [[/let scores/, "Start with three scores.", `*scores=1, 2, ${n}`],
      [/\.map/, "First item: 1 becomes 2.", `*map=1 → 2|sum=2`],
      [/\.map/, "Second item: 2 becomes 4.", `*map=2 → 4|sum=6`],
      [/\.map/, `Third item: ${n} becomes ${2 * n}.`, `*map=${n} → ${2 * n}|sum=${6 + 2 * n}`],
      [/println/, "Print the total.", `*screen=${6 + 2 * n}`]] }),
  modules: make({ guide: "pub opens a door from outside the module.",
    input: ["Bowls", 1, 4, 1, '"Soup"', n => `"${"Soup".repeat(n)}"`], out: n => "Soup".repeat(n),
    steps: n => [[/kitchen::cook/, "main asks the kitchen module to cook.", "*main=kitchen::cook()|mod kitchen=closed box"],
      [/pub fn cook/, "cook is pub, so main may call it.", "main=waiting|*mod kitchen=pub cook allowed"],
      [/println/, "The function inside the module prints.", `*screen=${"Soup".repeat(n)}`]] }),
  "smart-pointers": make({ guide: "Rc counts how many names own the same value.",
    input: ["Extra owners", 0, 3, 1, "let _b = Rc::clone(&a);", n => Array.from({ length: n }, (_, i) => `let _b${i} = Rc::clone(&a);`).join(" ")], out: n => String(n + 1),
    steps: n => [[/Rc::new/, "One value, one owner.", `heap="book"|*owners=1`],
      [n ? /Rc::clone/ : /Rc::new/, n ? "Each clone adds an owner, not a copy." : "No clones were added.", `heap="book"|*owners=${n + 1}`],
      [/strong_count/, "Ask Rc for the owner count.", `owners=${n + 1}|*screen=${n + 1}`]] }),
  threads: make({ guide: "A new thread does the sum while main waits at join.",
    input: ["Number", 0, 50, 40, "40 + 2", n => `${n} + 2`], out: n => String(n + 2),
    steps: n => [[/thread::spawn/, "Start a worker thread.", `main=continues|*worker=adding ${n} + 2`],
      [/join/, "main waits for the worker to finish.", `*main=waiting at join|worker=${n + 2}`],
      [/println/, "The result comes back to main and is printed.", `worker=finished|*screen=${n + 2}`]] }),
};
