import type { Topic } from "../../content";

export const rustOwnership: Topic = {
  id: "ownership",
  title: "Ownership",
  guide: {
    category: "Ownership",
    tags: "Ownership,Rust",
    description: "Who holds the locker key after a handoff?",
    overview: "An owner is responsible for a value. Moving a String gives that responsibility to the new name.",
    rule: "After a move, use the new owner.",
    use: "It frees memory safely without a garbage collector.",
    avoid: "Do not clone big values only to silence an error.",
    why: "Moving the key prevents the old owner from using it again.",
    how: "Create an owned string and move it from first to second.",
    mistakes: "Using the old name after a move does not compile.",
    uses: "A queue can take ownership of a message until a worker handles it.",
  },
  realWorld: "Who holds the locker key after a handoff?",
  idea: "After a move, use the new owner.",
  bridge: "Python names can share one object; Rust moves a String to one owner.",
  predict: {"question":"Which word does the new owner print?","answer":"key"},
  expected: "key",
  code: {
    rust: [
      ["fn main() {", "Rust starts running here. The steps sit between the braces."],
      ["    let first = String::from(\"key\");", "first owns this text. No other name owns it."],
      ["    let second = first;", "Ownership moves to second. first can no longer be used."],
      ["    println!(\"{second}\");", "second is the owner now. Printing it shows the text."],
      ["}", "Close the main function. The program ends here."],
    ],
  },
  fix: { rust: "fn main() {\n    let a = String::from(\"cat\");\n    let b = a;\n    println!(\"{a} {b}\");\n}" },
};
