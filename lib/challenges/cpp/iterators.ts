import type { Challenge } from "../define";
import { cppIterators } from "../../content/cpp/iterators";

const broken = cppIterators.fix.cpp!;

export default {
  id: "iterators",
  goal: "Add all three prices and print 10.",
  expected: "10",
  meaning: "The total is 8, so one price was left out.",
  cause: "The iterator starts at begin() + 1, which is the second item.",
  hint: "Start at the very first item.",
  steps: ["Find where the iterator it is created.", "Remove the + 1 after begin().", "Run the program and check the output."],
  avoid: "Start at begin() and stop at end() to visit every item.",
  broken,
  fixed: broken.replace("prices.begin() + 1", "prices.begin()"),
} satisfies Challenge & { id: string };
