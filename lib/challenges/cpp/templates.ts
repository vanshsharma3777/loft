import type { Challenge } from "../define";
import { cppTemplates } from "../../content/cpp/templates";

const broken = cppTemplates.fix.cpp!;

export default {
  id: "templates",
  goal: "Compare 3 with 2.5 and print 3.",
  expected: "3",
  meaning: "The compiler cannot decide what T is.",
  cause: "One input is an int and the other is a double, but T must be one type.",
  hint: "Say which type to use.",
  steps: ["Find the call to larger.", "Change it to larger<double>(3, 2.5).", "Run the program and check the output."],
  avoid: "Give both inputs the same type, or name T yourself.",
  broken,
  fixed: broken.replace("larger(3, 2.5)", "larger<double>(3, 2.5)"),
} satisfies Challenge & { id: string };
