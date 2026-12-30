import type { Topic } from "../../content";

export const cppOop: Topic = {
  id: "oop",
  title: "OOP",
  guide: {
    category: "OOP",
    tags: "class,object,public,private",
    description: "A class is a plan that keeps data and the actions on that data together. An object is one thing built from the plan.",
    overview: "A class lists what each object remembers, called fields, and what it can do, called methods. From one Account class you can make many accounts, and each has its own balance. Parts marked public can be used from outside. Parts marked private can be used only by the class itself.",
    rule: "Write class Name { ... }; with a semicolon after the closing brace. Keep data private and offer public methods that protect it.",
    use: "Use a class when some values and the rules for changing them belong together, such as a bank balance and its deposit rule.",
    avoid: "A single calculation with no remembered data can be an ordinary function. Do not wrap everything in a class just because you can.",
    why: "If the balance is a loose variable, any line of the program can set it to a negative number. A class puts one gate in front of it, so the rule is written once and always applied.",
    how: "Account a; makes one object with balance 0. a.deposit(50) runs the method on that object, and inside it balance means the balance of a. getBalance lets outside code read the value without being able to change it.",
    mistakes: "Forgetting the semicolon after the class gives a confusing error. Another is trying to use a private field from main, which does not compile. In a class, everything is private until you write public:.",
    uses: "Accounts, game characters, shopping carts, windows and buttons, and nearly every large C++ program.",
  },
  realWorld: "A bank account must never accept a negative deposit. How can the balance and that rule stay together?",
  idea: "Keep data and the rules for it in one place.",
  bridge: "Python and Java have classes too. C++ groups members under public: and private: labels and ends the class with a semicolon.",
  predict: { question: "What balance is printed?", answer: "50" },
  expected: "50",
  code: {
    cpp: [
      ["#include <iostream>", "This brings in the input and output tools. std::cout needs them."],
      ["class Account {", "This starts a plan called Account. Every account will follow it."],
      ["private:", "The members below are private. Only the code inside Account can touch them."],
      ["    int balance = 0;", "Each account remembers its own balance. It starts at zero."],
      ["public:", "The members below are public. Code outside the class may use them."],
      ["    void deposit(int amount) {", "deposit is a method, an action an account can do. It receives an amount."],
      ["        if (amount > 0) balance += amount;", "Add the amount only if it is positive. This is the rule that guards the balance."],
      ["    }", "The deposit method ends here."],
      ["    int getBalance() const { return balance; }", "This hands back the balance for reading. const promises that the method changes nothing."],
      ["};", "This closes the class. A semicolon is required after the brace."],
      ["int main() {", "The program starts running here. The braces hold its steps."],
      ["    Account a;", "Build one object from the plan and call it a. Its balance is 0."],
      ["    a.deposit(50);", "Ask a to accept 50. The dot picks the object the method works on."],
      ["    a.deposit(-10);", "Ask it to accept -10. The rule rejects it, so nothing changes."],
      ["    std::cout << a.getBalance() << \"\\n\";", "Read the balance through the public method. It prints 50."],
      ["}", "main ends here. The object a is removed automatically."],
    ],
  },
  fix: {
    cpp: `#include <iostream>
class Account {
private:
    int balance = 0;
public:
    void deposit(int amount) { balance += amount; }
    int getBalance() const { return balance; }
};
int main() {
    Account a;
    a.deposit(50);
    a.deposit(-10);
    std::cout << a.getBalance() << "\\n";
}`,
  },
};
