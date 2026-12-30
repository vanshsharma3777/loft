import type { Topic } from "../../content";

export const cppInheritance: Topic = {
  id: "inheritance",
  title: "Inheritance",
  guide: {
    category: "OOP",
    tags: "Base class,Derived class,: public",
    description: "A new class can reuse an existing one and add to it, without copying its code.",
    overview: "The class you start from is the base class. The new one is the derived class. class Van : public Vehicle means a van is a vehicle, so it already has everything public that a vehicle has, and can have extra members of its own.",
    rule: "Inherit only when the sentence 'a Van is a Vehicle' is true. Write : public Base after the new class name.",
    use: "Use it when several kinds of thing share data and actions, such as vans and cars that both count miles.",
    avoid: "A car has an engine but is not an engine. In that case store an Engine as a field instead of inheriting from it.",
    why: "If every vehicle class had its own copy of the mileage code, fixing a mistake would mean finding every copy. One shared base keeps the rule in one place.",
    how: "Van declares only load. When you call van.drive(7), C++ finds drive in Vehicle and runs it on the miles that are part of this van. Both trips add to the same number.",
    mistakes: "Writing class Van : Vehicle without public hides the inherited members from outside code. Declaring another miles in Van hides the base one, and the two counts drift apart.",
    uses: "Kinds of accounts, shapes, game enemies and widgets in user interface libraries.",
  },
  realWorld: "A delivery van needs the same mileage counter as other vehicles. How can it reuse it?",
  idea: "The derived class gets the base class's parts and adds its own.",
  bridge: "Java writes extends. C++ writes a colon, then public and the base class name.",
  predict: { question: "What two numbers are printed?", answer: "11 3" },
  expected: "11 3",
  code: {
    cpp: [
      ["#include <iostream>", "This brings in the input and output tools. std::cout needs them."],
      ["class Vehicle {", "This is the base class. It holds what every vehicle shares."],
      ["public:", "These members can be used from outside and by derived classes."],
      ["    int miles = 0;", "Each vehicle counts its own distance, starting at zero."],
      ["    void drive(int distance) { miles += distance; }", "drive adds a trip to the count. Any kind of vehicle can use it."],
      ["};", "The base class is complete."],
      ["class Van : public Vehicle {", "Van is built on Vehicle. It gets miles and drive for free."],
      ["public:", "The van's own members below are public."],
      ["    int boxes = 3;", "A van also carries boxes. An ordinary vehicle has no such field."],
      ["};", "The derived class is complete."],
      ["int main() {", "The program starts running here. The braces hold its steps."],
      ["    Van van;", "Make one van. It has miles from Vehicle and boxes of its own."],
      ["    van.drive(7);", "drive is not written in Van, so C++ uses the one from Vehicle. miles becomes 7."],
      ["    van.drive(4);", "A second trip adds to the same field. miles becomes 11."],
      ["    std::cout << van.miles << \" \" << van.boxes << \"\\n\";", "Read one inherited field and one of the van's own. It prints 11 3."],
      ["}", "main ends here. The van is removed automatically."],
    ],
  },
  fix: {
    cpp: `#include <iostream>
class Pet {
public:
    int collar = 42;
};
class Puppy : public Pet {
public:
    int collar = 0;
};
int main() {
    Puppy puppy;
    std::cout << puppy.collar << "\\n";
}`,
  },
};
