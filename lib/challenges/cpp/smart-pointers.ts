import type { Challenge } from "../define";
import { cppSmartPointers } from "../../content/cpp/smart-pointers";

const broken = cppSmartPointers.fix.cpp!;

export default {
  id: "smart-pointers",
  goal: "Hand the number to second and print 7.",
  expected: "7",
  meaning: "The compiler refuses to copy the pointer.",
  cause: "A unique_ptr has only one owner, so it cannot be copied.",
  hint: "Move ownership instead.",
  steps: ["Find where second is created.", "Write std::move(first) on the right side.", "Run the program and check the output."],
  avoid: "Move a unique_ptr. Use shared_ptr if two owners are needed.",
  broken,
  fixed: broken.replace("second = first;", "second = std::move(first);"),
} satisfies Challenge & { id: string };
