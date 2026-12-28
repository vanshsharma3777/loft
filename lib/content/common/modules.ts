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

export const rustModules: Topic = {
  id: "modules",
  title: "Modules",
  guide: {
    category: "Advanced",
    tags: "Modules,Rust",
    description: "A café separates kitchen code from billing. How can the front desk request a dish?",
    overview: "A module groups related items under a name. Items are private unless marked pub.",
    rule: "Use pub for what outside code may call.",
    use: "Organizing large projects and hiding details.",
    avoid: "A tiny program does not need many modules.",
    why: "Encapsulation keeps details private behind a public action. The caller only needs the kitchen’s public function.",
    how: "Group cook inside kitchen, mark it public and call it from main.",
    mistakes: "Calling a private function from outside its module does not compile.",
    uses: "Organizing large projects and hiding details.",
  },
  realWorld: "A café separates kitchen code from billing. How can the front desk request a dish?",
  idea: "Use pub for what outside code may call.",
  bridge: "Python modules are files; Rust can also declare a module inside a file.",
  predict: {"question":"Which dish does the kitchen print?","answer":"Soup"},
  expected: "Soup",
  code: {
    rust: [
      ["mod kitchen {", "This starts a module named kitchen. Related code goes inside."],
      ["    pub fn cook() { println!(\"Soup\"); }", "pub lets outside code call cook. It prints Soup."],
      ["}", "This brace closes the block above. Rust continues after it."],
      ["fn main() {", "Rust starts running here. The steps sit between the braces."],
      ["    kitchen::cook();", "The :: reaches into the module. This runs cook."],
      ["}", "Close the main function. The program ends here."],
    ],
  },
  fix: { rust: "mod bill {\n    fn pay() { println!(\"Paid\"); }\n}\nfn main() { bill::pay(); }" },
};
