import type { Challenge } from "../define";
import { cppReferences } from "../../content/cpp/references";

const broken = cppReferences.fix.cpp!;

export default {
  id: "references",
  goal: "A stamp card has 3 stamps. Make addStamp raise the real card to 4.",
  expected: "4",
  meaning: "The card still shows 3 after the function runs.",
  cause: "addStamp received a copy of card, so only the copy got the new stamp.",
  hint: "Make the parameter a reference.",
  steps: ["Find the parameter of addStamp.", "Change int stamps to int& stamps.", "Run the program and check the output."],
  avoid: "When a function must change your variable, pass it by reference.",
  broken,
  fixed: broken.replace("int stamps)", "int& stamps)"),
} satisfies Challenge & { id: string };
