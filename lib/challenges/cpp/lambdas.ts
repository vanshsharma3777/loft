import type { Challenge } from "../define";
import { cppLambdas } from "../../content/cpp/lambdas";

const broken = cppLambdas.fix.cpp!;

export default {
  id: "lambdas",
  goal: "Keep the fee that existed when the rule was made and print 110.",
  expected: "110",
  meaning: "The program prints 199.",
  cause: "[&fee] reads the variable at call time, after it changed to 99.",
  hint: "Capture a copy instead.",
  steps: ["Find the brackets of the lambda.", "Change [&fee] to [fee].", "Run the program and check the output."],
  avoid: "Use a value capture to freeze a value and a reference capture to follow it.",
  broken,
  fixed: broken.replace("[&fee]", "[fee]"),
} satisfies Challenge & { id: string };
