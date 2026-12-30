import type { Topic } from "../../content";

export const cppPointers: Topic = {
  id: "pointers",
  title: "Pointers",
  guide: {
    category: "Memory",
    tags: "Address,&,*,nullptr",
    description: "A pointer is a variable that stores where another value lives. Follow the address and you can read or change that value.",
    overview: "Every variable sits somewhere in memory, and that place has an address, like a house number. A pointer is a variable whose value is one of these addresses. &tickets means the address of tickets. *where means go to the address stored in where and use what is there.",
    rule: "int* declares a pointer to an int. Use & to get an address and * to follow it. Give a pointer a real address or nullptr, and check for nullptr before following it.",
    use: "Use a pointer when there may be nothing to point to, when the target must change while the program runs, or when working with memory you ask for yourself.",
    avoid: "If there is always a value and the target never changes, a reference is simpler and safer. Avoid pointers that outlive the variable they point to.",
    why: "Sometimes a program needs to say which value to work on, not just hand over a copy of it. A pointer holds that choice. It can be aimed at one variable now and another later, or at nothing.",
    how: "int* where = &tickets; stores the address of tickets in where. Passing where to sell copies the address, not the number. *stock -= 1; goes to that address and lowers the number that lives there, so main sees the change.",
    mistakes: "Following a pointer that is nullptr, or one that was never given a value, crashes the program or gives nonsense. Another mix-up is writing where = 2; when you meant *where = 2;. The first changes the address, the second changes the value.",
    uses: "Linked lists and trees, optional values, hardware and game engines, and many older C and C++ libraries.",
  },
  realWorld: "A desk sells one of three tickets. How can a function change the count at the desk?",
  idea: "& asks where a value lives. * goes there.",
  bridge: "Python and Java hide addresses from you. C++ lets you hold one in a variable and follow it yourself.",
  predict: { question: "What two numbers are printed?", answer: "2 2" },
  expected: "2 2",
  code: {
    cpp: [
      ["#include <iostream>", "This brings in the input and output tools. std::cout needs them."],
      ["void sell(int* stock) {", "sell receives a pointer to an int. The pointer says which count to lower."],
      ["    if (stock != nullptr) {", "nullptr means the pointer points to nothing. Check first, so we never follow an empty pointer."],
      ["        *stock -= 1;", "The * follows the address. It lowers the number stored there by one."],
      ["    }", "This ends the safety check. An empty pointer would skip the sale."],
      ["}", "The function is done. The pointer copy disappears, but the changed count stays."],
      ["int main() {", "The program starts running here. The braces hold its steps."],
      ["    int tickets = 3;", "Make a box called tickets. It holds 3."],
      ["    int* where = &tickets;", "The & gets the address of tickets. where now points at that box."],
      ["    sell(where);", "Hand the address to sell. The function changes the box that main owns."],
      ["    std::cout << tickets << \" \" << *where << \"\\n\";", "Read the box by its name and through the pointer. Both show 2 because they are one box."],
      ["}", "This brace ends main. The program is finished."],
    ],
  },
  fix: {
    cpp: `#include <iostream>
int main() {
    int front = 3;
    int back = 3;
    int* desk = &back;
    *desk -= 1;
    std::cout << front << "\\n";
}`,
  },
};
