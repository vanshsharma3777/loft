import type { Topic } from "../../content";

export const borrowing: Topic = {
  id: "borrowing",
  title: "Borrowing",
  guide: {
    category: "Ownership",
    tags: "Borrowing,Rust",
    description: "A chat app edits a greeting. Can a preview read it while the app keeps it?",
    overview: "Borrowing lets code use a value without taking ownership. A reference gives access to that value.",
    rule: "Use & for a shared read. Finish changes before that view needs the text.",
    use: "The preview needs no separate copy.",
    avoid: "Add punctuation and read through a reference.",
    why: "Do not change text while a shared view still needs it.",
    how: "A search tool can read a document without owning it.",
    mistakes: "Share a value for a short read.",
    uses: "Move the value if the recipient should own it.",
  },
  realWorld: "A chat app edits a greeting. Can a preview read it while the app keeps it?",
  idea: "Use & for a shared read. Finish changes before that view needs the text.",
  bridge: "Rust checks when a reference can be used. Python does not require a borrow mark.",
  predict: {"question":"What greeting appears, including punctuation?","answer":"hi!"},
  expected: "hi!",
  code: {
    rust: [
      ["fn main() {", "Rust starts in the function named main. The opening brace begins its steps."],
      ["    let mut s = String::from(\"hi\");", "Create a greeting that s owns. The word mut permits edits."],
      ["    s.push_str(\"!\");", "Add punctuation to the end. The original text changes."],
      ["    let view = &s;", "Borrow the text for reading. The owner is still s."],
      ["    println!(\"{}\", view);", "Print through the reference. No copy of the text is needed."],
      ["}", "Close the main function. The program ends here."],
    ],
  },
  fix: { rust: "fn main() {\n    let mut trails = [\"Oak\", \"Lake\"];\n    let view = &trails;\n    trails[0] = \"Pine\";\n    println!(\"{}\", view[0]);\n}" },
};
