import type { Challenge } from "../define";
import { cppAbstraction } from "../../content/cpp/abstraction";

const broken = cppAbstraction.fix.cpp!;

export default {
  id: "abstraction",
  goal: "Give Letter a postage of 20 and print it.",
  expected: "20",
  meaning: "The compiler says Letter is abstract.",
  cause: "Letter does not override the pure virtual method postage.",
  hint: "Write postage inside Letter.",
  steps: ["Find the empty Letter class.", "Add public: and int postage() const override { return 20; }", "Run the program and check the output."],
  avoid: "A concrete class must override every method marked = 0.",
  broken,
  fixed: broken.replace("class Letter : public Parcel {\n", "class Letter : public Parcel {\npublic:\n    int postage() const override { return 20; }\n"),
} satisfies Challenge & { id: string };
