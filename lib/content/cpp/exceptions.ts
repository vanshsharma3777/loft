import type { Topic } from "../../content";

export const cppExceptions: Topic = {
  id: "exceptions",
  title: "Exceptions",
  guide: {
    category: "Advanced",
    tags: "try,catch,throw",
    description: "When something goes wrong, report it and let another part of the program decide what to do.",
    overview: "throw stops the current work and sends an error object upward. A try block marks the code that might fail, and a matching catch block handles the problem. The program then carries on after the catch.",
    rule: "Throw an exception type from <stdexcept> and catch it by const reference. Catch only what you can actually handle.",
    use: "Use exceptions for unexpected failures, such as text that should be a number or a file that cannot be opened.",
    avoid: "Do not use them for ordinary choices, such as a search that may find nothing. An if statement is clearer and faster there.",
    why: "A ticket machine that receives the word two should not crash. It should say what was wrong and wait for the next person.",
    how: "std::stoi turns text into a number. For \"two\" it throws std::invalid_argument. C++ skips the rest of the try block, jumps to the catch, prints the message and continues.",
    mistakes: "An exception that nobody catches ends the program. Catching with catch (...) and doing nothing hides real problems.",
    uses: "Parsing input, opening files and network connections, and checking values in constructors.",
  },
  realWorld: "A ticket machine gets the word two instead of digits. How can it keep running?",
  idea: "throw reports the problem. catch handles it.",
  bridge: "Python writes raise and except. C++ writes throw and catch.",
  predict: { question: "What is printed?", answer: "Use digits" },
  expected: "Use digits",
  code: {
    cpp: [
      ["#include <iostream>", "This brings in the input and output tools. std::cout needs them."],
      ["#include <stdexcept>", "This defines standard error types such as std::invalid_argument."],
      ["#include <string>", "This gives us std::string and std::stoi."],
      ["int main() {", "The program starts running here. The braces hold its steps."],
      ["    std::string typed = \"two\";", "Pretend a customer typed this word. It is not made of digits."],
      ["    try {", "Start the block that might fail."],
      ["        int count = std::stoi(typed);", "stoi tries to read a number from the text. It throws when there are no digits."],
      ["        std::cout << count * 2 << \"\\n\";", "This runs only if the line above worked. It prints the price of the tickets."],
      ["    } catch (const std::invalid_argument&) {", "If that kind of error was thrown, control jumps here."],
      ["        std::cout << \"Use digits\\n\";", "Tell the customer what to do. The program stays alive."],
      ["    }", "The error has been handled. Running continues from here."],
      ["}", "main ends here."],
    ],
  },
  fix: {
    cpp: `#include <iostream>
#include <stdexcept>
#include <string>
int main() {
    std::string typed = "two";
    try {
        std::cout << std::stoi(typed) << "\\n";
    } catch (const std::out_of_range&) {
        std::cout << "Use digits\\n";
    }
}`,
  },
};
