import type { Topic } from "../../content";

export const cppConstructors: Topic = {
  id: "constructors",
  title: "Constructors",
  guide: {
    category: "OOP",
    tags: "Constructor,Initializer list,Object setup",
    description: "A constructor sets up a new object the moment it is made, so it never starts half empty.",
    overview: "A constructor is a special method with the same name as its class and no return type. C++ runs it automatically when an object is created. The values you write after the object's name are passed to it.",
    rule: "Name the constructor exactly like the class. Set fields in the initializer list, the part after the colon and before the brace.",
    use: "Use a constructor when an object needs starting values to be valid, such as a ticket that must have a seat number.",
    avoid: "If every field has a sensible default, you may not need to write one. Keep long jobs, such as reading files, out of constructors.",
    why: "Without a constructor you must remember to set every field after creating the object. Forgetting one leaves a number holding leftover nonsense.",
    how: "Ticket first(12); creates the object and calls Ticket(int number). The list : seat(number) stores 12 in first's seat field. Creating second runs the same constructor again with another number.",
    mistakes: "Giving the constructor a return type, even void, is an error. Writing int seat = number; inside the body makes a new local variable and leaves the field unset.",
    uses: "Opening a file, setting a player's starting health, giving an order its ID and preparing containers.",
  },
  realWorld: "Each new train ticket needs its own seat number. How can it get one as soon as it is printed?",
  idea: "A new object is set up before you can use it.",
  bridge: "It plays the role of __init__ in Python. In C++ it is named after the class.",
  predict: { question: "What two seats are printed?", answer: "12 19" },
  expected: "12 19",
  code: {
    cpp: [
      ["#include <iostream>", "This brings in the input and output tools. std::cout needs them."],
      ["class Ticket {", "This is the plan for a ticket. Each ticket remembers one seat."],
      ["public:", "The members below can be used from outside the class."],
      ["    int seat;", "seat holds a whole number. Every ticket has its own."],
      ["    Ticket(int number) : seat(number) {}", "This is the constructor. It copies number into seat as the ticket is being made."],
      ["};", "This closes the class. Remember the semicolon."],
      ["int main() {", "The program starts running here. The braces hold its steps."],
      ["    Ticket first(12);", "Make a ticket and pass 12 to the constructor. first.seat is now 12."],
      ["    Ticket second(19);", "Make a separate ticket with 19. The first one is not affected."],
      ["    std::cout << first.seat << \" \" << second.seat << \"\\n\";", "Read the seat from each object. It prints 12 19."],
      ["}", "main ends here. Both tickets are removed automatically."],
    ],
  },
  fix: {
    cpp: `#include <iostream>
class Ticket {
public:
    int seat = 0;
    Ticket(int number) { int seat = number; }
};
int main() {
    Ticket first(12);
    std::cout << first.seat << "\\n";
}`,
  },
};
