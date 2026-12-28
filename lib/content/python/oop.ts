import type { Topic } from "../../content";

export const pythonOop: Topic = {
  guide: {
    category: "OOP",
    tags: "OOP,Python",
    description: "How can a bank account accept a deposit of 50 and ignore a deposit of minus 10?",
    overview: "Object-oriented programming, or OOP, groups information with actions. A class is a plan for making individual objects.",
    rule: "A method is a function on an object. The name self refers to that object.",
    use: "Group actions that use the same information.",
    avoid: "For one sum, use a simple expression.",
    why: "Each account needs its own balance and the same deposit rule.",
    how: "Make one account, try both deposits and check the balance.",
    mistakes: "Forgetting self can change a local name instead of the account balance.",
    uses: "A library card can hold its loans and check its limit.",
  },
  id: "oop",
  title: "OOP",
  realWorld: "How can a bank account accept a deposit of 50 and ignore a deposit of minus 10?",
  idea: "A method is a function on an object. The name self refers to that object.",
  bridge: "",
  predict: { question: "What balance is printed after both deposits?", answer: "50" },
  expected: "50",
  code: {
    python: [
      ["class Account:","Define a plan called Account. Each account made from it can hold its own money."],
      ["    def __init__(self):","Python calls this method to set up a new account. The new account is self."],
      ["        self.balance = 0","Store a value called balance on the account. Every new account starts at zero."],
      ["    def deposit(self, amount):","Define the action for adding money. The amount is the value supplied by the caller."],
      ["        if amount > 0:","Check for a positive amount. Zero and negative amounts skip the next line."],
      ["            self.balance += amount","Add the amount to this account. Save the new balance on the same object."],
      ["a = Account()","Make one account. Give it the short name a."],
      ["a.deposit(50)","Ask the account to add 50. The method checks the amount first."],
      ["a.deposit(-10)","Try a negative deposit. The check prevents it from changing the balance."],
      ["print(a.balance)","Read the balance from a. Print the amount that passed the check."],
    ],
  },
  fix: { python: "class Robot:\n    def __init__(self):\n        self.energy = 3\n\n    def move(self):\n        self.energy += 1\n\nbot = Robot()\nbot.move()\nprint(bot.energy)" },
};
