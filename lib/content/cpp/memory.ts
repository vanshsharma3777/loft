import type { Topic } from "../../content";

export const cppMemory: Topic = {
  id: "memory",
  title: "Memory",
  guide: {
    category: "Memory",
    tags: "Stack,Heap,new,delete",
    description: "A program keeps values in two main places, the stack and the heap. Learn who cleans up each one.",
    overview: "The stack holds a function's ordinary variables. They are created when the line runs and removed automatically when their block ends. The heap is a large store you ask for yourself with new. Heap memory stays until you give it back with delete.",
    rule: "Every new needs one delete, and every new[] needs one delete[]. In everyday code, prefer std::vector or a smart pointer, which clean up for you.",
    use: "Learn new and delete to understand what containers do for you. You need the heap when the size is known only while the program runs, or when data must outlive the function that made it.",
    avoid: "Do not use new for a single small value that only one function needs. A normal variable is faster and cannot leak. For a growable list, use std::vector.",
    why: "A normal array needs its size written when you build the program. A school may not know how many marks there are until the program is running. The heap lets the program ask for exactly that many boxes.",
    how: "new int[seats] reserves a row of boxes on the heap and gives back the address of the first one. The pointer marks sits on the stack and remembers that address. delete[] marks; returns the row, and setting marks to nullptr records that it is gone.",
    mistakes: "Forgetting delete causes a memory leak: the program keeps memory it can no longer reach. Using a value after delete, or deleting it twice, is undefined behaviour, which means anything may happen.",
    uses: "Game worlds, image editors, and databases all hold data whose size is unknown until run time. Containers such as std::vector manage heap memory inside.",
  },
  realWorld: "A teacher only learns the number of students when class begins. How can the program make exactly that many boxes?",
  idea: "Stack memory cleans itself up. Memory from new is yours to give back.",
  bridge: "Python and Java have a garbage collector that frees memory for you. Plain new in C++ does not, so you free it or use a type that does.",
  predict: { question: "What total is printed?", answer: "60" },
  expected: "60",
  code: {
    cpp: [
      ["#include <iostream>", "This brings in the input and output tools. std::cout needs them."],
      ["int main() {", "The program starts running here. Its ordinary variables live on the stack."],
      ["    int seats = 3;", "seats is an ordinary variable. It says how many boxes we want."],
      ["    int* marks = new int[seats];", "new[] reserves that many int boxes on the heap. marks holds the address of the first box."],
      ["    int total = 0;", "total is another stack variable. It starts the sum at zero."],
      ["    for (int i = 0; i < seats; i++) {", "Visit each box once. Positions start at 0 and stop before seats."],
      ["        marks[i] = (i + 1) * 10;", "Write a mark into box i. The boxes get 10, 20, 30 and so on."],
      ["        total += marks[i];", "Read the box we just filled. Add it to the running total."],
      ["    }", "The loop goes back until every box has been used."],
      ["    delete[] marks;", "Give the whole row back to the heap. The boxes must not be used after this."],
      ["    marks = nullptr;", "Point marks at nothing. This stops the old address from being used by mistake."],
      ["    std::cout << total << \"\\n\";", "Print the total. It is a stack variable, so it is still safe to read."],
      ["}", "main ends here. The stack variables are removed automatically."],
    ],
  },
  fix: {
    cpp: `#include <iostream>
int main() {
    int* price = new int(25);
    delete price;
    price = nullptr;
    if (price != nullptr) std::cout << *price << "\\n";
    else std::cout << "Gone\\n";
}`,
  },
};
