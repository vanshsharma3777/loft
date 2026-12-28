import type { Topic } from "../../content";

export const pythonClosures: Topic = {
  guide: {
    category: "Advanced",
    tags: "Closures,Python",
    description: "A shop adds the same delivery charge to many orders. How can it set the charge once?",
    overview: "A closure is a function that remembers a name from the function that made it. It can use that name later.",
    rule: "Return the inner function itself so you can call it later.",
    use: "Keep a small rule with the value it needs.",
    avoid: "Pass a normal input if the fee changes every time.",
    why: "Each shop can keep its own delivery charge.",
    how: "Make a price function with a fixed fee and use it on an order.",
    mistakes: "Parentheses run a function. Leave them off when handing the function back.",
    uses: "A currency tool can remember a rate for a batch of prices.",
  },
  id: "closures",
  title: "Closures",
  realWorld: "A shop adds the same delivery charge to many orders. How can it set the charge once?",
  idea: "Return the inner function itself so you can call it later.",
  bridge: "",
  predict: { question: "What total includes the delivery charge?", answer: "15" },
  expected: "15",
  code: {
    python: [
      ["def with_delivery(fee):","Make a function that receives a charge. Its job is to build another function."],
      ["    def total(price):","Define a function inside the first one. Its input is an order price."],
      ["        return price + fee","Read fee from the surrounding function. Add it to the new price."],
      ["    return total","Hand back the function itself. No order price is needed yet."],
      ["local = with_delivery(3)","Build a function that remembers a charge of three. Store it as local."],
      ["print(local(12))","Use the saved function for a price of twelve. Print the total including delivery."],
    ],
  },
  fix: { python: "def scoring(points):\n    def score(goals):\n        return goals * points\n    return score()\nleague = scoring(3)\nprint(league(4))" },
};

export const rustClosures: Topic = {
  id: "closures",
  title: "Closures",
  guide: {
    category: "Advanced",
    tags: "Closures,Rust",
    description: "How can a shop remember a delivery fee when pricing several orders?",
    overview: "A closure is a small function stored in a name. It can use values from around it.",
    rule: "Parameters go between the bars.",
    use: "Filtering, sorting and callbacks.",
    avoid: "Use a named function when the logic is long.",
    why: "A closure can read a nearby value each time it runs.",
    how: "Store the fee, create the calculation and call it with a price.",
    mistakes: "A closure that changes a captured value must be declared mut.",
    uses: "Filtering, sorting and callbacks.",
  },
  realWorld: "How can a shop remember a delivery fee when pricing several orders?",
  idea: "Parameters go between the bars.",
  bridge: "A Rust closure is like a Python lambda, but it can hold several lines.",
  predict: {"question":"What total includes delivery?","answer":"25"},
  expected: "25",
  code: {
    rust: [
      ["fn main() {", "Rust starts running here. The steps sit between the braces."],
      ["    let fee = 5;", "Save the delivery fee. The closure will read it when called."],
      ["    let total = |price: i32| price + fee;", "The bars hold the parameter. The closure also reads fee from outside."],
      ["    println!(\"{}\", total(20));", "Call it with 20. Adding the fee gives 25."],
      ["}", "Close the main function. The program ends here."],
    ],
  },
  fix: { rust: "fn main() {\n    let mut count = 0;\n    let visit = || count += 1;\n    visit();\n    visit();\n    println!(\"{count}\");\n}" },
};
