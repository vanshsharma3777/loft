import type { Topic } from "../../content";

export const pythonComprehensions: Topic = {
  guide: {
    category: "Advanced",
    tags: "Comprehensions,Python",
    description: "A café wants a list of prices after doubling only the positive amounts. How can it skip refunds?",
    overview: "A list comprehension builds a list by applying a rule to each item. It can also filter items, which means keeping only matches.",
    rule: "Write the new value first, then the loop and the optional test.",
    use: "Use one short rule to build a new list.",
    avoid: "Use a regular loop if each item needs many steps.",
    why: "The original prices stay available for checking.",
    how: "Take each price, keep positive ones and double them.",
    mistakes: "Test the original value before changing it. Check where zero belongs.",
    uses: "A report can list only orders that still need payment.",
  },
  id: "comprehensions",
  title: "Comprehensions",
  realWorld: "A café wants a list of prices after doubling only the positive amounts. How can it skip refunds?",
  idea: "Write the new value first, then the loop and the optional test.",
  bridge: "",
  predict: { question: "What list is printed, including brackets?", answer: "[6, 10]" },
  expected: "[6, 10]",
  code: {
    python: [
      ["prices = [3, -1, 5]","Store two sales and a refund. The refund has a minus sign."],
      ["offers = [p * 2 for p in prices if p > 0]","Take each price as p and skip values at or below zero. Put twice each remaining price into a new list."],
      ["print(offers)","Show the new list. The original prices still have their old values."],
    ],
  },
  fix: { python: "scores = [12, 40, 65]\nprint([s for s in scores if s > 40])" },
};
