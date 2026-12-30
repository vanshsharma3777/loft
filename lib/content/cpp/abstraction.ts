import type { Topic } from "../../content";

export const cppAbstraction: Topic = {
  id: "abstraction",
  title: "Abstraction",
  guide: {
    category: "OOP",
    tags: "Abstract class,Pure virtual,= 0",
    description: "Describe what every kind must be able to do, and let each kind decide how.",
    overview: "An abstract class has at least one pure virtual method, written with = 0. It has no body in the base. You cannot create an object of the abstract class itself, only of a derived class that fills in the missing method.",
    rule: "End a required method with = 0, and override every such method in each concrete class.",
    use: "Use it when callers need a promise, such as every parcel can report its postage, but there is no sensible default.",
    avoid: "Do not build an abstract class for a single implementation that will never have a second one.",
    why: "A label printer only cares that a parcel can tell its postage. It should not depend on how letters and boxes calculate it.",
    how: "Parcel declares postage() = 0. Letter supplies a body. print accepts const Parcel& and calls postage(), so it works with any parcel written now or later.",
    mistakes: "Trying to write Parcel p; does not compile. Forgetting to override the method leaves the derived class abstract too, and the error appears where you create it.",
    uses: "Payment gateways, storage backends, shapes with an area and device drivers.",
  },
  realWorld: "A post office prints a label for any parcel. How can it ask for postage without knowing the parcel's kind?",
  idea: "The base says what. The derived class says how.",
  bridge: "It is close to an abstract class in Java or Python's abc module.",
  predict: { question: "What is printed?", answer: "Postage: 20" },
  expected: "Postage: 20",
  code: {
    cpp: [
      ["#include <iostream>", "This brings in the input and output tools. std::cout needs them."],
      ["class Parcel {", "This describes any parcel. It is not a particular one."],
      ["public:", "The members below form the promise to callers."],
      ["    virtual int postage() const = 0;", "Every parcel must report its postage. = 0 means there is no body here."],
      ["    virtual ~Parcel() = default;", "A virtual destructor keeps cleanup safe for derived objects."],
      ["};", "The abstract class is complete."],
      ["class Letter : public Parcel {", "Letter is a real kind of parcel."],
      ["public:", "Its method is public."],
      ["    int postage() const override { return 20; }", "Letter keeps the promise. Its postage is 20."],
      ["};", "Letter has no missing methods, so objects of it can be made."],
      ["void print(const Parcel& parcel) {", "print accepts any parcel. It only relies on the promise."],
      ["    std::cout << \"Postage: \" << parcel.postage() << \"\\n\";", "Ask for the postage and print it."],
      ["}", "print ends here."],
      ["int main() {", "The program starts running here. The braces hold its steps."],
      ["    Letter letter;", "Make a letter. A plain Parcel could not be made."],
      ["    print(letter);", "Print its label. It shows Postage: 20."],
      ["}", "main ends here."],
    ],
  },
  fix: {
    cpp: `#include <iostream>
class Parcel {
public:
    virtual int postage() const = 0;
};
class Letter : public Parcel {
};
int main() {
    Letter letter;
    std::cout << letter.postage() << "\\n";
}`,
  },
};
