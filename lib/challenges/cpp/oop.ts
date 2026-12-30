import type { Challenge } from "../define";
import { cppOop } from "../../content/cpp/oop";

const broken = cppOop.fix.cpp!;

export default {
  id: "oop",
  goal: "Reject the negative deposit and print 50.",
  expected: "50",
  meaning: "The balance is 40 because -10 was added.",
  cause: "deposit accepts every number, including negative ones.",
  hint: "Check the amount inside deposit.",
  steps: ["Find the body of deposit.", "Add the test if (amount > 0) before balance += amount.", "Run the program and check the output."],
  avoid: "Put the rule inside the class so every caller follows it.",
  broken,
  fixed: broken.replace("{ balance += amount; }", "{ if (amount > 0) balance += amount; }"),
} satisfies Challenge & { id: string };
