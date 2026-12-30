import type { Challenge } from "../define";
import { cppPointers } from "../../content/cpp/pointers";

const broken = cppPointers.fix.cpp!;

export default {
  id: "pointers",
  goal: "Sell one ticket from the front desk and print the front count, 2.",
  expected: "2",
  meaning: "The front desk still shows 3 tickets.",
  cause: "The pointer desk holds the address of back, so the sale changed the wrong box.",
  hint: "Aim desk at front.",
  steps: ["Look at the line that gives desk its address.", "Change &back to &front.", "Run the program and check the output."],
  avoid: "Check which variable a pointer points at before changing the value.",
  broken,
  fixed: broken.replace("&back", "&front"),
} satisfies Challenge & { id: string };
