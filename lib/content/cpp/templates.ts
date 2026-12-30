import type { Topic } from "../../content";

export const cppTemplates: Topic = {
  id: "templates",
  title: "Templates",
  guide: {
    category: "Advanced",
    tags: "template,typename,Generic code",
    description: "Write a function or class once and use it with many types.",
    overview: "A template is a pattern with a blank for the type. template <typename T> says T is that blank. When you use it with an int, the compiler makes an int version. With text, it makes a text version.",
    rule: "Put template <typename T> before the function or class. The operations you use on T must exist for the type you give it.",
    use: "Use a template when the same steps work for several types, such as finding the larger of two values or storing a box of anything.",
    avoid: "If the code only ever handles one type, write it plainly. Templates make error messages longer.",
    why: "Without templates you would copy the same function for int, double and string, then fix every copy when something changes.",
    how: "larger(3, 9) makes the compiler set T to int. larger<std::string> sets T to text, where > compares alphabetical order. The vector and map you already know are templates too.",
    mistakes: "Passing two different types, as in larger(3, 2.5), fails because T cannot be both. Say which one you mean with larger<double>(3, 2.5).",
    uses: "Containers, algorithms, math libraries and reusable tools of every kind.",
  },
  realWorld: "A game needs the larger of two scores and the later of two names. Can one function do both?",
  idea: "The type is a blank that the compiler fills in.",
  bridge: "Like generics in Java or Go, but C++ builds a separate version for each type you use.",
  predict: { question: "What is printed?", answer: "9 Zoya" },
  expected: "9 Zoya",
  code: {
    cpp: [
      ["#include <iostream>", "This brings in the input and output tools. std::cout needs them."],
      ["#include <string>", "This gives us std::string for names."],
      ["template <typename T>", "This says the next function has a type blank called T."],
      ["T larger(T a, T b) {", "larger takes two values of type T and returns a T."],
      ["    return a > b ? a : b;", "If a is greater, give back a, otherwise b. The ? : form is a short if."],
      ["}", "The template ends here."],
      ["int main() {", "The program starts running here. The braces hold its steps."],
      ["    int score = larger(3, 9);", "Both inputs are whole numbers, so T becomes int. score is 9."],
      ["    std::string name = larger<std::string>(\"Asha\", \"Zoya\");", "Here we name the type ourselves. Zoya comes later in the alphabet than Asha."],
      ["    std::cout << score << \" \" << name << \"\\n\";", "Print both results. It shows 9 Zoya."],
      ["}", "main ends here."],
    ],
  },
  fix: {
    cpp: `#include <iostream>
template <typename T>
T larger(T a, T b) { return a > b ? a : b; }
int main() {
    std::cout << larger(3, 2.5) << "\\n";
}`,
  },
};
