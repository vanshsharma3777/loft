import type { Topic } from "../../content";

export const rustLifetimes: Topic = {
  id: "lifetimes",
  title: "Lifetimes",
  guide: {
    category: "Advanced",
    tags: "Lifetimes,Rust",
    description: "A fruit sign shows the longer of two names. Can it point to that text without copying it?",
    overview: "A lifetime says how long a borrowed value stays usable. The name 'a links the inputs to the result.",
    rule: "A returned borrow cannot outlive the value it points to.",
    use: "Functions that return part of their input, such as a parser.",
    avoid: "Return an owned String when the function creates new text.",
    why: "The sign borrows one of the inputs. Both inputs must remain valid while the answer is used.",
    how: "Compare the byte counts and return a view of the longer word. These letters each take one byte.",
    mistakes: "A lifetime label cannot make data live longer. A reference must stop being used before its owner goes away.",
    uses: "Functions that return part of their input, such as a parser.",
  },
  realWorld: "A fruit sign shows the longer of two names. Can it point to that text without copying it?",
  idea: "A returned borrow cannot outlive the value it points to.",
  bridge: "Python keeps objects alive for you; Rust checks borrows before running.",
  predict: {"question":"Which fruit name appears?","answer":"banana"},
  expected: "banana",
  code: {
    rust: [
      ["fn longer<'a>(a: &'a str, b: &'a str) -> &'a str {", "The 'a label links both inputs to the result. The result is usable only while they are."],
      ["    if a.len() > b.len() { a } else { b }", "Compare the lengths. The longer text is returned."],
      ["}", "This brace closes the block above. Rust continues after it."],
      ["fn main() {", "Rust starts running here. The steps sit between the braces."],
      ["    println!(\"{}\", longer(\"fig\", \"banana\"));", "banana is longer than fig. It is printed."],
      ["}", "Close the main function. The program ends here."],
    ],
  },
  fix: { rust: "fn first(a: &str, _b: &str) -> &str { a }\nfn main() { println!(\"{}\", first(\"sun\", \"moon\")); }" },
};
