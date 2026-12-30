import type { Challenge } from "../define";
import { cppThreads } from "../../content/cpp/threads";

const broken = cppThreads.fix.cpp!;

export default {
  id: "threads",
  goal: "Let the worker update the original status and print Saved.",
  expected: "Saved",
  meaning: "The program still prints Saving.",
  cause: "The lambda captured a copy of status, so the worker changed only its copy.",
  hint: "Capture status by reference.",
  steps: ["Find the capture list of the lambda.", "Replace [status]() mutable with [&status].", "Run the program and check the output."],
  avoid: "Join first, and share the original when the result must come back.",
  broken,
  fixed: broken.replace("[status]() mutable", "[&status]"),
} satisfies Challenge & { id: string };
