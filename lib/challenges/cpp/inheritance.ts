import type { Challenge } from "../define";
import { cppInheritance } from "../../content/cpp/inheritance";

const broken = cppInheritance.fix.cpp!;

export default {
  id: "inheritance",
  goal: "A puppy inherits a collar number from Pet. Print 42.",
  expected: "42",
  meaning: "The puppy shows collar 0.",
  cause: "A second collar field in Puppy hides the one from Pet.",
  hint: "Remove the extra field from Puppy.",
  steps: ["Find the second int collar.", "Delete that line so Puppy uses the inherited field.", "Run the program and check the output."],
  avoid: "Do not redeclare a field the base class already has.",
  broken,
  fixed: broken.replace("\n    int collar = 0;", ""),
} satisfies Challenge & { id: string };
