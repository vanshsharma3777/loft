import type { Challenge } from "../define";
import { cppEncapsulation } from "../../content/cpp/encapsulation";

const broken = cppEncapsulation.fix.cpp!;

export default {
  id: "encapsulation",
  goal: "Refuse to sell more cans than there are and print 3.",
  expected: "3",
  meaning: "The count became negative.",
  cause: "sell subtracts without checking the stock.",
  hint: "Check that the amount is positive and in stock.",
  steps: ["Find the body of sell.", "Subtract only if amount > 0 && amount <= cans.", "Run the program and check the output."],
  avoid: "Every method that changes a field should protect its limits.",
  broken,
  fixed: broken.replace("{ cans -= amount; }", "{ if (amount > 0 && amount <= cans) cans -= amount; }"),
} satisfies Challenge & { id: string };
