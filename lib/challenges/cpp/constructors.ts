import type { Challenge } from "../define";
import { cppConstructors } from "../../content/cpp/constructors";

const broken = cppConstructors.fix.cpp!;

export default {
  id: "constructors",
  goal: "Give the ticket seat 12 and print it.",
  expected: "12",
  meaning: "The seat is still 0.",
  cause: "The line int seat = number; creates a new local variable instead of setting the field.",
  hint: "Use an initializer list to set the field.",
  steps: ["Look at the constructor body.", "Write Ticket(int number) : seat(number) {} instead.", "Run the program and check the output."],
  avoid: "Set fields in the initializer list and do not redeclare them.",
  broken,
  fixed: broken.replace("{ int seat = number; }", ": seat(number) {}"),
} satisfies Challenge & { id: string };
