import type { Topic } from "../../content";

export const rustIterators: Topic = {
  id: "iterators",
  title: "Iterators",
  guide: {
    category: "Advanced",
    tags: "Iterators,Rust",
    description: "A game doubles each score before adding them. Can you do this without saving a second list?",
    overview: "An iterator hands out items one at a time. Methods such as map and sum work on that stream.",
    rule: "The map step describes how to change each item. The sum step asks for those items and adds them.",
    use: "Processing lists, files and search results.",
    avoid: "A plain for loop is clearer for complex steps.",
    why: "Each score can go straight from the doubling step to the sum.",
    how: "Visit each score, double it and add the new values.",
    mistakes: "map alone changes nothing until you collect or sum it.",
    uses: "Processing lists, files and search results.",
  },
  realWorld: "A game doubles each score before adding them. Can you do this without saving a second list?",
  idea: "Nothing runs until something consumes the iterator.",
  bridge: "Iterators work much like Python generator expressions.",
  predict: {"question":"What is the total after doubling?","answer":"12"},
  expected: "12",
  code: {
    rust: [
      ["fn main() {", "Rust starts running here. The steps sit between the braces."],
      ["    let scores = [1, 2, 3];", "Store three scores in an array. An array holds a fixed number of items."],
      ["    let total: i32 = scores.iter().map(|n| n * 2).sum();", "iter visits each score and map doubles it. sum adds 2, 4 and 6."],
      ["    println!(\"{total}\");", "This prints the total. It is 12."],
      ["}", "Close the main function. The program ends here."],
    ],
  },
  fix: { rust: "fn main() {\n    let n = [1, 3, 5];\n    let big = n.iter().filter(|x| **x > 2);\n    println!(\"{}\", big);\n}" },
};
