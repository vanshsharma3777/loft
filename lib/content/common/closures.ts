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
