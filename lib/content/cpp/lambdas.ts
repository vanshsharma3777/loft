import type { Topic } from "../../content";

export const cppLambdas: Topic = {
  id: "lambdas",
  title: "Lambdas",
  guide: {
    category: "Advanced",
    tags: "Lambda,Capture,auto",
    description: "A lambda is a small function written right where you need it. It can also remember nearby values.",
    overview: "A lambda has three parts: [ ] says which outside variables it may use, ( ) lists its inputs, and { } holds its body. You can store it in a variable with auto or pass it straight to another function.",
    rule: "Capture by value with [fee] to keep a copy, or by reference with [&fee] to see later changes. Capture only what you use.",
    use: "Use a lambda for a short job used in one place, such as a sorting rule or a test for count_if.",
    avoid: "If the body grows long or is needed in several places, write a named function.",
    why: "Algorithms often need your own rule. Writing it next to the call is easier to read than a function far away.",
    how: "auto wrap = [fee](int price) { return price + fee; }; copies fee into the lambda at that line. Calling wrap(100) later uses the copy, even if the original fee has changed.",
    mistakes: "Using a variable without capturing it does not compile. Expecting a value capture to follow later changes is another. A reference capture must not outlive its variable.",
    uses: "Sorting rules, filters, button click handlers and tasks handed to threads.",
  },
  realWorld: "A shop adds a gift wrapping fee to any price. How can the rule remember the fee?",
  idea: "A function with no name that can carry values with it.",
  bridge: "Like a Python lambda, but the body can hold many statements and you list what it captures.",
  predict: { question: "What is printed?", answer: "110" },
  expected: "110",
  code: {
    cpp: [
      ["#include <iostream>", "This brings in the input and output tools. std::cout needs them."],
      ["int main() {", "The program starts running here. The braces hold its steps."],
      ["    int fee = 10;", "The wrapping fee is 10."],
      ["    auto wrap = [fee](int price) { return price + fee; };", "Make a lambda and call it wrap. [fee] stores a copy of the fee inside it."],
      ["    fee = 99;", "Change the outside variable. The copy inside wrap is still 10."],
      ["    std::cout << wrap(100) << \"\\n\";", "Call wrap with a price of 100. It adds the saved fee and prints 110."],
      ["}", "main ends here."],
    ],
  },
  fix: {
    cpp: `#include <iostream>
int main() {
    int fee = 10;
    auto wrap = [&fee](int price) { return price + fee; };
    fee = 99;
    std::cout << wrap(100) << "\\n";
}`,
  },
};
