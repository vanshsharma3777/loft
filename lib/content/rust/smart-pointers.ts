import type { Topic } from "../../content";

export const rustSmartPointers: Topic = {
  id: "smart-pointers",
  title: "Smart pointers",
  guide: {
    category: "Advanced",
    tags: "Smart pointers,Rust",
    description: "Two shelves share one catalogue. How can they keep the same text without making a copy?",
    overview: "A smart pointer manages access to data. Rc is a shared handle that counts owners of the same value in one thread.",
    rule: "Rc::clone adds another owner without copying the value.",
    use: "Trees, linked structures and shared data in one thread.",
    avoid: "Do not use Rc when one owner is enough.",
    why: "A shared value stays available until its last owner lets go.",
    how: "Create one owner, clone its handle and count the owners.",
    mistakes: "Moving an Rc leaves the old name unusable, just like a String.",
    uses: "Trees, linked structures and shared data in one thread.",
  },
  realWorld: "Two shelves share one catalogue. How can they keep the same text without making a copy?",
  idea: "Rc::clone adds another owner without copying the value.",
  bridge: "Python counts shared references automatically; Rust asks you to choose Rc.",
  predict: {"question":"How many owners share the catalogue?","answer":"2"},
  expected: "2",
  code: {
    rust: [
      ["use std::rc::Rc;", "Bring Rc into this file. Rc means reference counted."],
      ["fn main() {", "Rust starts running here. The steps sit between the braces."],
      ["    let a = Rc::new(String::from(\"book\"));", "Put the text inside an Rc. a is the first owner."],
      ["    let _b = Rc::clone(&a);", "This adds a second owner. The text is not copied."],
      ["    println!(\"{}\", Rc::strong_count(&a));", "Ask how many owners exist. The answer is 2."],
      ["}", "Close the main function. The program ends here."],
    ],
  },
  fix: { rust: "use std::rc::Rc;\nfn main() {\n    let a = Rc::new(\"map\");\n    let b = a;\n    println!(\"{a} {b}\");\n}" },
};
