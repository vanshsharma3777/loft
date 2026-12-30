import type { Topic } from "../../content";

export const cppMethodOverloading: Topic = {
  id: "method-overloading",
  title: "Method overloading",
  guide: {
    category: "OOP",
    tags: "Same name,Parameters,Compile time",
    description: "Several methods can share one name if their inputs differ. C++ picks the right one from what you pass.",
    overview: "Overloading means writing more than one version of a method under the same name. The versions must differ in the number or the types of their parameters. The compiler chooses while building the program.",
    rule: "Change the parameter list, not just the return type. Two methods that differ only in what they return do not compile.",
    use: "Use it when one job makes sense for different inputs, such as the area of a square or of a rectangle.",
    avoid: "If two versions do different jobs, give them different names. Versions that differ only by int and double can surprise the reader.",
    why: "Names like areaOfSquare and areaOfRectangle make callers remember extra words. One name, area, says the job, and the inputs say which shape.",
    how: "shapes.area(4) has one number, so the compiler chooses area(int side). shapes.area(2, 4) has two, so it chooses area(int width, int height). The choice is fixed before the program runs.",
    mistakes: "Expecting the return type to separate two versions is the classic error. Another is passing a decimal to an int version and losing the part after the point.",
    uses: "Constructors with different inputs, print and add functions for several types, and many standard library methods.",
  },
  realWorld: "A tile shop needs the area of squares and rectangles. Can both use the name area?",
  idea: "Same name, different inputs.",
  bridge: "Python keeps only the last function with a name. C++ keeps them all and picks by parameter list.",
  predict: { question: "What two areas are printed?", answer: "16 8" },
  expected: "16 8",
  code: {
    cpp: [
      ["#include <iostream>", "This brings in the input and output tools. std::cout needs them."],
      ["class Shapes {", "This class groups the area calculations."],
      ["public:", "The methods below can be called from outside."],
      ["    int area(int side) { return side * side; }", "This version takes one number. It works out a square."],
      ["    int area(int width, int height) { return width * height; }", "This version has the same name but takes two numbers. It works out a rectangle."],
      ["};", "The class is complete."],
      ["int main() {", "The program starts running here. The braces hold its steps."],
      ["    Shapes shapes;", "Make an object so that we can call its methods."],
      ["    int square = shapes.area(4);", "One input picks the square version. square becomes 16."],
      ["    int rectangle = shapes.area(2, 4);", "Two inputs pick the rectangle version. rectangle becomes 8."],
      ["    std::cout << square << \" \" << rectangle << \"\\n\";", "Print both areas. It shows 16 8."],
      ["}", "main ends here."],
    ],
  },
  fix: {
    cpp: `#include <iostream>
class Shapes {
public:
    int area(int side) { return side * side; }
};
int main() {
    Shapes shapes;
    std::cout << shapes.area(2, 5) << "\\n";
}`,
  },
};
