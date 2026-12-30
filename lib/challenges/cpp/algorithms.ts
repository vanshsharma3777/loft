import type { Challenge } from "../define";
import { cppAlgorithms } from "../../content/cpp/algorithms";

const broken = cppAlgorithms.fix.cpp!;

export default {
  id: "algorithms",
  goal: "Print the fastest (smallest) time, 55.",
  expected: "55",
  meaning: "The program prints 72, which is only the first time entered.",
  cause: "front() reads the first item, and the times were never sorted.",
  hint: "Sort the times before reading the front.",
  steps: ["Find the line that creates times.", "Add std::sort(times.begin(), times.end()); below it.", "Run the program and check the output."],
  avoid: "Methods such as front() follow the current order. Sort first if you need the smallest.",
  broken,
  fixed: broken.replace("    std::cout", "    std::sort(times.begin(), times.end());\n    std::cout"),
} satisfies Challenge & { id: string };
