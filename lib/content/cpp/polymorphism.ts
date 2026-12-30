import type { Topic } from "../../content";

export const cppPolymorphism: Topic = {
  id: "polymorphism",
  title: "Polymorphism",
  guide: {
    category: "OOP",
    tags: "Many forms,virtual,Base reference",
    description: "Write code once for a base class and let each kind of object answer in its own way.",
    overview: "Polymorphism means many forms. One function takes a base reference. You can hand it a standard order or an express order, and the same call, fee(), gives a different answer for each.",
    rule: "Declare the shared method virtual in the base, and pass objects by reference or pointer so their real type is kept.",
    use: "Use it when one piece of code must handle several related kinds, especially when you expect to add more later.",
    avoid: "If there is only one kind, or a simple if is clearer, you do not need a class hierarchy.",
    why: "Without it, checkout needs an if for every order type and must be edited whenever a new type appears. With it, a new class supplies its own fee and checkout stays the same.",
    how: "checkout calls order.fee(). The reference's type is Order, but the object behind it may be Express. Because fee is virtual, C++ calls the version that belongs to the object.",
    mistakes: "Taking the parameter as Order order copies only the base part, so the derived behaviour is lost. This is called slicing. A base class used this way should also have a virtual destructor.",
    uses: "Payment methods, shapes on a canvas, file formats and any system that accepts plug-ins.",
  },
  realWorld: "A shop charges different delivery fees. How can one checkout function handle every order type?",
  idea: "One call, many behaviours.",
  bridge: "Java methods are virtual by default. In C++ you ask for it with the word virtual.",
  predict: { question: "What two fees are printed?", answer: "40 90" },
  expected: "40 90",
  code: {
    cpp: [
      ["#include <iostream>", "This brings in the input and output tools. std::cout needs them."],
      ["class Order {", "This is the base class. It describes any order."],
      ["public:", "The members below can be used from outside."],
      ["    virtual int fee() const { return 40; }", "A normal delivery costs 40. virtual lets other orders answer differently."],
      ["    virtual ~Order() = default;", "A virtual destructor makes cleanup safe through a base pointer. It is a good habit here."],
      ["};", "The base class is complete."],
      ["class Express : public Order {", "Express is a kind of Order."],
      ["public:", "Its method is public."],
      ["    int fee() const override { return 90; }", "Express delivery costs 90. This replaces the base answer."],
      ["};", "The derived class is complete."],
      ["int checkout(const Order& order) { return order.fee(); }", "checkout works with any order. The real object decides the fee."],
      ["int main() {", "The program starts running here. The braces hold its steps."],
      ["    Order normal;", "Make a normal order."],
      ["    Express fast;", "Make an express order."],
      ["    std::cout << checkout(normal) << \" \" << checkout(fast) << \"\\n\";", "Use the same function for both. It prints 40 90."],
      ["}", "main ends here."],
    ],
  },
  fix: {
    cpp: `#include <iostream>
class Order {
public:
    virtual int fee() const { return 40; }
};
class Express : public Order {
public:
    int fee() const override { return 90; }
};
int checkout(Order order) { return order.fee(); }
int main() {
    Express fast;
    std::cout << checkout(fast) << "\\n";
}`,
  },
};
