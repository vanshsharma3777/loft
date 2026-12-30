import type { Topic } from "../../content";

export const cppIterators: Topic = {
  id: "iterators",
  title: "Iterators",
  guide: {
    category: "Standard library",
    tags: "begin,end,auto,Traversal",
    description: "An iterator is a bookmark inside a container. Move it along to visit each item, and follow it to read or change that item.",
    overview: "begin() gives an iterator at the first item. end() marks the spot just after the last item, not the last item itself. *it means the item the iterator is on, and ++it moves to the next one.",
    rule: "Loop while it != end(). Never follow end(), because there is no item there. Adding to or erasing from a vector can make old iterators invalid.",
    use: "Use iterators with the standard algorithms, when you need to erase or insert at a found spot, or when a container such as a set has no index numbers.",
    avoid: "To simply visit every item, a range-based loop, for (int score : scores), is shorter and harder to get wrong.",
    why: "A vector has positions, but a set or map does not. Iterators give every container the same way to be walked, so one algorithm can work with all of them.",
    how: "auto lets the compiler work out the iterator's long type name. The loop starts at begin(), doubles the item with *it *= 2;, adds it to the total, then ++it steps forward. When it reaches end(), the loop stops.",
    mistakes: "Writing it <= scores.end() reads past the last item. Printing it instead of *it does not compile for a vector, because the iterator is the bookmark, not the value.",
    uses: "Searching, sorting, removing items, and walking through maps, sets, strings and files.",
  },
  realWorld: "A game doubles each score and adds them up. How can one bookmark visit every score?",
  idea: "it is where you are. *it is what is there.",
  bridge: "Python's for loop uses an iterator behind the scenes. In C++ you can hold it and move it yourself.",
  predict: { question: "What total is printed?", answer: "12" },
  expected: "12",
  code: {
    cpp: [
      ["#include <iostream>", "This brings in the input and output tools. std::cout needs them."],
      ["#include <vector>", "This gives us std::vector. We will walk through one."],
      ["int main() {", "The program starts running here. The braces hold its steps."],
      ["    std::vector<int> scores = {1, 2, 3};", "Make a vector with three scores. They sit at positions 0, 1 and 2."],
      ["    int total = 0;", "total keeps the running sum. It starts at zero."],
      ["    for (auto it = scores.begin(); it != scores.end(); ++it) {", "Start at the first score and stop at end. ++it moves one step each turn."],
      ["        *it *= 2;", "Follow the iterator to the score and double it. The vector itself changes."],
      ["        total += *it;", "Read the doubled score. Add it to the total."],
      ["    }", "Move the bookmark forward and test it again."],
      ["    std::cout << total << \"\\n\";", "Print the sum of the doubled scores. It shows 12."],
      ["}", "main ends here. The vector frees its own memory."],
    ],
  },
  fix: {
    cpp: `#include <iostream>
#include <vector>
int main() {
    std::vector<int> prices = {2, 3, 5};
    int total = 0;
    for (auto it = prices.begin() + 1; it != prices.end(); ++it) {
        total += *it;
    }
    std::cout << total << "\\n";
}`,
  },
};
