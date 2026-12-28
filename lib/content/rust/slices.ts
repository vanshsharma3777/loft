import type { Topic } from "../../content";

export const rustSlices: Topic = {
  id: "slices",
  title: "Slices",
  guide: {
    category: "Ownership",
    tags: "Slices,Rust",
    description: "A teacher wants just the two middle marks from four tests. Can you read them without copying the list?",
    overview: "A slice borrows a continuous part of a collection. It does not copy the items.",
    rule: "A range includes its start and stops before its end.",
    use: "Reading part of a list or a piece of text.",
    avoid: "Do not slice past the end.",
    why: "A slice lets you work with part of the original array, a fixed group of values.",
    how: "Borrow positions one and two, then add the two values in the view.",
    mistakes: "An end index that is too large stops the program.",
    uses: "Reading part of a list or a piece of text.",
  },
  realWorld: "A teacher wants just the two middle marks from four tests. Can you read them without copying the list?",
  idea: "A range includes its start and stops before its end.",
  bridge: "A Python slice copies a list; a Rust slice only borrows it.",
  predict: {"question":"What is the sum of the two middle marks?","answer":"50"},
  expected: "50",
  code: {
    rust: [
      ["fn main() {", "Rust starts running here. The steps sit between the braces."],
      ["    let marks = [10, 20, 30, 40];", "This array holds four numbers. Counting starts at index 0."],
      ["    let middle = &marks[1..3];", "The slice borrows indexes 1 and 2. Index 3 is left out."],
      ["    println!(\"{}\", middle[0] + middle[1]);", "This adds 20 and 30. It prints 50."],
      ["}", "Close the main function. The program ends here."],
    ],
  },
  fix: { rust: "fn main() {\n    let n = [4, 5, 6];\n    let last = &n[2..4];\n    println!(\"{}\", last[0] + last[1]);\n}" },
};
