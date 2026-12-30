import type { Challenge } from "../define";
import { cppPolymorphism } from "../../content/cpp/polymorphism";

const broken = cppPolymorphism.fix.cpp!;

export default {
  id: "polymorphism",
  goal: "Charge the express fee and print 90.",
  expected: "90",
  meaning: "The fee is 40, the normal one.",
  cause: "checkout takes Order by value, which copies only the base part of the object.",
  hint: "Pass the order by reference.",
  steps: ["Find the parameter of checkout.", "Change Order order to const Order& order.", "Run the program and check the output."],
  avoid: "Pass polymorphic objects by reference or pointer.",
  broken,
  fixed: broken.replace("checkout(Order order)", "checkout(const Order& order)"),
} satisfies Challenge & { id: string };
