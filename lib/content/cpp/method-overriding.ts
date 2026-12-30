import type { Topic } from "../../content";

export const cppMethodOverriding: Topic = {
  id: "method-overriding",
  title: "Method overriding",
  guide: {
    category: "OOP",
    tags: "virtual,override,Derived class",
    description: "A derived class can replace how an inherited method behaves, while keeping the same name and inputs.",
    overview: "Overriding means writing a new body for a method that the base class already has. The base marks it virtual, which lets C++ choose the version that matches the real object, even when you reach it through a base reference.",
    rule: "Write virtual in the base and override in the derived class, with the same name, inputs and const.",
    use: "Use it when every kind can do an action but each does it its own way, such as doorbells that make different sounds.",
    avoid: "Do not override a method only to copy the same body. If the behaviour never differs, a normal method is enough.",
    why: "The button that presses a doorbell should not need to know which model is fitted. It asks the bell to ring, and the bell answers in its own way.",
    how: "press takes a const Bell&. Passing a Chime is allowed because a Chime is a Bell. At run time, ring() looks at the real object and calls the Chime version.",
    mistakes: "Without virtual, a call through a base reference runs the base version. override catches another slip: if the signature does not match, the compiler stops you. Passing the object by value slices off the derived part.",
    uses: "Drawing different shapes, game characters attacking in their own way, and plugging new parts into a framework.",
  },
  realWorld: "A shop swaps its plain bell for a chime. How can the same button produce the new sound?",
  idea: "The real object decides which version runs.",
  bridge: "Python methods can always be overridden. In C++ the base must allow it with virtual.",
  predict: { question: "What is printed?", answer: "Chime" },
  expected: "Chime",
  code: {
    cpp: [
      ["#include <iostream>", "This brings in the input and output tools. std::cout needs them."],
      ["class Bell {", "This is the base class for every doorbell."],
      ["public:", "The methods below can be called from outside."],
      ["    virtual void ring() const { std::cout << \"Buzz\\n\"; }", "virtual means a derived class may replace this. The plain sound is Buzz."],
      ["};", "The base class is complete."],
      ["class Chime : public Bell {", "Chime is a kind of Bell."],
      ["public:", "The replacement method is public too."],
      ["    void ring() const override { std::cout << \"Chime\\n\"; }", "This replaces ring for chimes. override asks the compiler to check that it matches the base."],
      ["};", "The derived class is complete."],
      ["void press(const Bell& bell) {", "press accepts any bell by reference. It does not need to know the kind."],
      ["    bell.ring();", "Call ring on whatever object arrived. Its real type picks the version."],
      ["}", "press ends here."],
      ["int main() {", "The program starts running here. The braces hold its steps."],
      ["    Chime bell;", "Make a chime. It is also usable as a Bell."],
      ["    press(bell);", "Press it. The chime version runs and prints Chime."],
      ["}", "main ends here."],
    ],
  },
  fix: {
    cpp: `#include <iostream>
class Bell {
public:
    void ring() const { std::cout << "Buzz\\n"; }
};
class Chime : public Bell {
public:
    void ring() const { std::cout << "Chime\\n"; }
};
void press(const Bell& bell) { bell.ring(); }
int main() {
    Chime bell;
    press(bell);
}`,
  },
};
