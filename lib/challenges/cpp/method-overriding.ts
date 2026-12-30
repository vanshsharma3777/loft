import type { Challenge } from "../define";
import { cppMethodOverriding } from "../../content/cpp/method-overriding";

const broken = cppMethodOverriding.fix.cpp!;

export default {
  id: "method-overriding",
  goal: "Make the button ring the chime and print Chime.",
  expected: "Chime",
  meaning: "The program prints Buzz even though the object is a chime.",
  cause: "ring is not virtual, so the reference type Bell decides which version runs.",
  hint: "Mark the base method virtual.",
  steps: ["Find ring in Bell.", "Write virtual before void ring() in Bell, and add override in Chime.", "Run the program and check the output."],
  avoid: "Without virtual, C++ does not look at the real object.",
  broken,
  fixed: broken.replace("    void ring() const { std::cout << \"Buzz", "    virtual void ring() const { std::cout << \"Buzz").replace("void ring() const { std::cout << \"Chime", "void ring() const override { std::cout << \"Chime"),
} satisfies Challenge & { id: string };
