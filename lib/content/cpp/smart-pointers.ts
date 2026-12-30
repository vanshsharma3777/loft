import type { Topic } from "../../content";

export const cppSmartPointers: Topic = {
  id: "smart-pointers",
  title: "Smart pointers",
  guide: {
    category: "Advanced",
    tags: "unique_ptr,shared_ptr,Ownership",
    description: "A smart pointer owns heap memory and frees it for you at the right time.",
    overview: "std::unique_ptr has exactly one owner. std::shared_ptr lets several owners share one value and keeps a count of them. When the last owner disappears, the memory is deleted automatically.",
    rule: "Create them with std::make_unique or std::make_shared. Reach for unique_ptr first, and use shared_ptr only when ownership is truly shared.",
    use: "Use them whenever an object must live on the heap, so that no path through the program can forget delete.",
    avoid: "An ordinary local variable or a std::vector is simpler when it will do. Do not create two separate smart pointers from one raw pointer.",
    why: "With plain new and delete, an early return or an exception can skip the delete and leak memory. A smart pointer cleans up whenever it goes out of scope.",
    how: "make_shared builds the text once. Copying the pointer adds an owner, not a second text. use_count reports 2. When second goes out of scope at its closing brace, the count drops back to 1.",
    mistakes: "Trying to copy a unique_ptr does not compile; move it with std::move instead. Two shared_ptr objects pointing at each other never reach zero, which std::weak_ptr solves.",
    uses: "Tree and graph nodes, caches, objects shared between parts of a program and any resource that must be released.",
  },
  realWorld: "Two shelves share one catalogue. How can they use the same copy and remove it only when both are gone?",
  idea: "The memory lives as long as someone owns it.",
  bridge: "Rust has Box and Rc for the same two jobs. Python counts references for you on every object.",
  predict: { question: "What two counts are printed?", answer: "2 1" },
  expected: "2 1",
  code: {
    cpp: [
      ["#include <iostream>", "This brings in the input and output tools. std::cout needs them."],
      ["#include <memory>", "This gives us the smart pointer types."],
      ["#include <string>", "This gives us std::string for the catalogue."],
      ["int main() {", "The program starts running here. The braces hold its steps."],
      ["    auto first = std::make_shared<std::string>(\"books\");", "Create the text on the heap with one owner, first. No new or delete is written."],
      ["    long together = 0;", "together will remember the owner count while both shelves exist."],
      ["    {", "Open an inner block. Variables made here end at its closing brace."],
      ["        auto second = first;", "Copy the pointer, not the text. Both now own the same catalogue."],
      ["        together = first.use_count();", "Ask how many owners there are. The answer is 2."],
      ["    }", "second goes away here. The text stays because first still owns it."],
      ["    std::cout << together << \" \" << first.use_count() << \"\\n\";", "Print the count from inside the block and the count now. It shows 2 1."],
      ["}", "first goes away. It was the last owner, so the text is deleted."],
    ],
  },
  fix: {
    cpp: `#include <iostream>
#include <memory>
int main() {
    std::unique_ptr<int> first = std::make_unique<int>(7);
    std::unique_ptr<int> second = first;
    std::cout << *second << "\\n";
}`,
  },
};
