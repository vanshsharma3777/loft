import type { Challenge } from "../define";
import { cppMemory } from "../../content/cpp/memory";

const broken = cppMemory.fix.cpp!;

export default {
  id: "memory",
  goal: "Print the price, 25, and then free its memory.",
  expected: "25",
  meaning: "The program prints Gone instead of the price.",
  cause: "The memory was deleted and the pointer emptied before the price was read.",
  hint: "Read the value first, delete it afterwards.",
  steps: ["Move delete price; and price = nullptr; to the end of main.", "Keep the two lines in the same order, after the printing.", "Run the program and check the output."],
  avoid: "Call delete only when you have finished using the value.",
  broken,
  fixed: broken.replace("    delete price;\n    price = nullptr;\n", "").replace(/\n}$/, "\n    delete price;\n    price = nullptr;\n}"),
} satisfies Challenge & { id: string };
