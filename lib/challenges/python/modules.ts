import type { Challenge } from "../define";

export default {
  goal: "Use the math module to find the side length of a square with area 81. Print 9.0.",
  expected: "9.0",
  broken: `import math

area = 81
print(sqrt(area))`,
  fixed: `import math

area = 81
print(math.sqrt(area))`,
  meaning: "Python cannot find the name sqrt.",
  cause: "Importing math gives you the name math. It does not add sqrt as a separate name.",
  hint: "Use the module name before sqrt.",
  steps: [
    "Use the module name before sqrt.",
    "Replace sqrt(area) with math.sqrt(area).",
    "Run the program and check the output."
  ],
  avoid: "Check whether you imported the whole module or an individual function."
} satisfies Challenge;
