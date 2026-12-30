import type { Challenge } from "../define";
import { cppExceptions } from "../../content/cpp/exceptions";

const broken = cppExceptions.fix.cpp!;

export default {
  id: "exceptions",
  goal: "Catch the bad input and print Use digits.",
  expected: "Use digits",
  meaning: "The program stops with an uncaught error.",
  cause: "stoi throws invalid_argument, but the catch is waiting for out_of_range.",
  hint: "Catch the type that is actually thrown.",
  steps: ["Read the error type in the message.", "Change std::out_of_range to std::invalid_argument.", "Run the program and check the output."],
  avoid: "A catch runs only for a matching exception type.",
  broken,
  fixed: broken.replace("std::out_of_range", "std::invalid_argument"),
} satisfies Challenge & { id: string };
