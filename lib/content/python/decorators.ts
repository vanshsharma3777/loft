import type { Topic } from "../../content";

export const pythonDecorators: Topic = {
  guide: {
    category: "Advanced",
    tags: "Decorators,Python",
    description: "A receipt needs a label before its total. How can you add it without changing the price calculation?",
    overview: "A decorator takes a function and supplies a replacement. A wrapper is a function that calls the original and adds a step.",
    rule: "Put @ and the decorator name above the function to wrap it.",
    use: "Use one decorator for several similar functions.",
    avoid: "Keep a single simple print simple when reuse brings no benefit.",
    why: "The price rule stays separate from the printed format.",
    how: "Wrap price once and let the wrapper add text after each call.",
    mistakes: "Return the wrapper itself during setup. Calling it then would need an item count too early.",
    uses: "A shop can add labels to several receipt calculations.",
  },
  id: "decorators",
  title: "Decorators",
  realWorld: "A receipt needs a label before its total. How can you add it without changing the price calculation?",
  idea: "Put @ and the decorator name above the function to wrap it.",
  bridge: "",
  predict: { question: "What complete line appears for three items?", answer: "Total: 12" },
  expected: "Total: 12",
  code: {
    python: [
      ["def labelled(function):","Accept the original function. The name function will let us call it later."],
      ["    def wrapper(count):","Create a replacement function. It takes the same item count."],
      ["        amount = function(count)","Run the original price calculation. Store the number it sends back."],
      ["        return f\"Total: {amount}\"","Insert the number inside the text using braces. Return the whole label."],
      ["    return wrapper","Give Python the replacement function. It remembers the original."],
      ["@labelled","Apply labelled to the function below. Python will store the wrapper under the name price."],
      ["def price(count):","Define the original price calculation. Its input counts the items."],
      ["    return count * 4","Each item costs four. Return the cost to the wrapper."],
      ["print(price(3))","Call the wrapped function for three items. Print its labelled result."],
    ],
  },
  fix: { python: "def loud(function):\n    def wrapper():\n        return function().upper()\n    return wrapper()\n\n@loud\ndef greet():\n    return \"hello\"\n\nprint(greet())" },
};
