import type { Topic } from "../../content";

export const cppEncapsulation: Topic = {
  id: "encapsulation",
  title: "Encapsulation",
  guide: {
    category: "OOP",
    tags: "private,public,Getters,Rules",
    description: "Hide an object's data and let outside code change it only through methods that check the rules.",
    overview: "Encapsulation means wrapping data inside a class and controlling the door to it. The field is private. Public methods decide what changes are allowed and what others may read.",
    rule: "Make fields private. Check every change inside the method that makes it, and give read access with a const method.",
    use: "Use it whenever a value has a limit, such as stock that cannot go below zero or an age that cannot be negative.",
    avoid: "A plain bundle of values with no rules can be a struct with public fields. A getter and setter for every field, with no checks, protects nothing.",
    why: "If any code can write machine.cans = -5, one careless line breaks the program far away from where you notice it. A private field means only a few lines can ever change it.",
    how: "The machine starts with 5 cans. sell(2) is allowed because 2 is not more than 5. sell(10) fails the check, returns without changing anything, and the count stays 3.",
    mistakes: "Checking the rule in main instead of inside the class lets other callers skip it. Another is returning a reference to a private field, which hands out the key to change it.",
    uses: "Bank balances, stock counts, volume controls, passwords and any setting with a valid range.",
  },
  realWorld: "A vending machine holds five cans. How can it refuse to sell more than it has?",
  idea: "Only the class changes its own data, and it checks first.",
  bridge: "Python relies on naming habits such as _cans. C++ enforces private at compile time.",
  predict: { question: "How many cans are left?", answer: "3" },
  expected: "3",
  code: {
    cpp: [
      ["#include <iostream>", "This brings in the input and output tools. std::cout needs them."],
      ["class Machine {", "This is the plan for a vending machine. It looks after its own stock."],
      ["private:", "What follows is hidden from code outside the class."],
      ["    int cans = 5;", "The machine starts with five cans. Outside code cannot write to this."],
      ["public:", "What follows may be used from outside."],
      ["    void sell(int amount) {", "sell is the only way to lower the stock. It receives how many are wanted."],
      ["        if (amount > 0 && amount <= cans) cans -= amount;", "Sell only a positive number that is in stock. && means both tests must be true."],
      ["    }", "The sell method ends here."],
      ["    int left() const { return cans; }", "This lets others read the count. const means it cannot change it."],
      ["};", "This closes the class. A semicolon follows."],
      ["int main() {", "The program starts running here. The braces hold its steps."],
      ["    Machine machine;", "Make one machine. It holds five cans."],
      ["    machine.sell(2);", "Ask for two cans. There are enough, so three remain."],
      ["    machine.sell(10);", "Ask for ten. The check fails, so nothing is sold."],
      ["    std::cout << machine.left() << \"\\n\";", "Read the count through the public method. It prints 3."],
      ["}", "main ends here. The machine is removed automatically."],
    ],
  },
  fix: {
    cpp: `#include <iostream>
class Machine {
private:
    int cans = 5;
public:
    void sell(int amount) { cans -= amount; }
    int left() const { return cans; }
};
int main() {
    Machine machine;
    machine.sell(2);
    machine.sell(10);
    std::cout << machine.left() << "\\n";
}`,
  },
};
