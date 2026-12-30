import type { Challenge } from "../define";
import { cppSets } from "../../content/cpp/sets";

const broken = cppSets.fix.cpp!;

export default {
  id: "sets",
  goal: "Count the different guests and print 2.",
  expected: "2",
  meaning: "The program says 3 guests came, but only two different people did.",
  cause: "A vector keeps every item, including repeats.",
  hint: "Use a container that keeps each value once.",
  steps: ["Include <set> and make guests a std::set<std::string>.", "Change each push_back to insert.", "Run the program and check the output."],
  avoid: "Use a set when repeats must not be counted.",
  broken,
  fixed: broken.replace("<vector>", "<set>").replace("std::vector", "std::set").replaceAll("push_back", "insert"),
} satisfies Challenge & { id: string };
