import type { Challenge } from "../define";
import { cppListsAndDictionaries } from "../../content/cpp/lists-and-dictionaries";

const broken = cppListsAndDictionaries.fix.cpp!;

export default {
  id: "lists-and-dictionaries",
  goal: "Print the mark saved for Vansh, 90.",
  expected: "90",
  meaning: "The program prints 0.",
  cause: "The key vansh has a small v. The map treats it as a new key and creates it with 0.",
  hint: "Spell the key exactly as it was saved.",
  steps: ["Compare the two keys letter by letter.", "Change vansh to Vansh in the print line.", "Run the program and check the output."],
  avoid: "Keys are case sensitive. Use count(key) to check that a key exists.",
  broken,
  fixed: broken.replace("marks[\"vansh\"]", "marks[\"Vansh\"]"),
} satisfies Challenge & { id: string };
