import type { Topic } from "../../content";

export const pythonModules: Topic = {
  guide: {
    category: "Organizing code",
    tags: "Modules,Python",
    description: "A shop has 17 mugs and each box holds 6. How many boxes must it order?",
    overview: "A module is a collection of Python code you can reuse. The math module includes tools for numbers.",
    rule: "Use import to load a module and a dot to pick a tool.",
    use: "Use math when a calculation has a standard name.",
    avoid: "Simple addition needs no import.",
    why: "Even one extra mug needs a whole box.",
    how: "Divide the mug count by the box size and round up.",
    mistakes: "Rounding to the nearest number can leave a mug out. Try 13 mugs.",
    uses: "A ticket office rounds up to find the number of buses needed.",
  },
  id: "modules",
  title: "Modules",
  realWorld: "A shop has 17 mugs and each box holds 6. How many boxes must it order?",
  idea: "Use import to load a module and a dot to pick a tool.",
  bridge: "",
  predict: { question: "How many boxes does the shop need?", answer: "3" },
  expected: "3",
  code: {
    python: [
      ["import math","Load the math module. Python now knows what the name math means."],
      ["mugs = 17","Store the number of mugs. Change this to test another order."],
      ["boxes = math.ceil(mugs / 6)","The slash means divide. The ceil function rounds the result up to a whole number."],
      ["print(boxes)","Show the box count. It includes the partly filled box."],
    ],
  },
  fix: { python: "import math\n\narea = 81\nprint(sqrt(area))" },
};
