import type { Topic } from "../content";

export const borrowing: Topic = {
  guide: {
    "category": "Memory",
    "tags": "Rust,References,Text",
    "description": "Read a value without taking it away from its owner.",
    "overview": "The owner is the name responsible for a value. A borrow lets another name use the same value for a while.",
    "rule": "Finish changing the text before you lend it out for reading.",
    "use": "Another part of the program needs to read the same text.",
    "avoid": "The other part needs its own separate copy to edit.",
    "why": "You want to finish a greeting and then let another part of the program print it without making a second copy.",
    "how": "Make the greeting, add punctuation, then use & to get a reference. A reference is a way to reach the original text. Print through that reference.",
    "mistakes": "Changing the greeting while a reader still needs it can make Rust reject the program. Move the change before the borrow.",
    "uses": "A text editor can pass a long document to a word counter without copying it."
  },
  "id": "borrowing",
  "title": "Borrowing",
  "realWorld": "Updating a shared string safely",
  "code": {
    "rust": [
      ["fn main() {", "The program starts inside main. This groups the steps the computer should run first. No numbers have changed yet."],
      ["    let mut s = String::from(\"hi\");", "Create a piece of text named s with the letters hi. The word mut allows us to change it. We need that permission to add punctuation."],
      ["    s.push_str(\"!\");", "Add an exclamation mark to the end of s. We finish writing before letting other code read it. The text changes from hi to hi!"],
      ["    let view = &s;", "The ampersand lets view read s without taking it away. We need only a look at the text, so no copy is made. Both names now lead to hi!"],
      ["    println!(\"{}\", view);", "Print the text through view. This lets us check the finished greeting without changing it. The screen shows hi!"],
      [
        "}",
        ""
      ]
    ]
  },
  "bridge": "Python allows aliases while changing an object. Rust requires exclusive access for mutation.",
  "predict": {
    "question": "What does view print?",
    "answer": "hi!"
  },
  "fix": {
    "rust": "fn main() {\n    let mut s = String::from(\"hi\");\n    let view = &s;\n    s.push_str(\"!\");\n    println!(\"{}\", view);\n}"
  },
  "expected": "hi!"
};
