import type { Topic } from "../content";

export const oop: Topic = {
  guide: {
    "category": "Program structure",
    "tags": "Classes,Objects,Methods",
    "description": "Keep a value and the rules for changing it together.",
    "overview": "Object-oriented programming, or OOP, groups related information and actions. A class is a plan. An object is one thing made from that plan.",
    "rule": "Let the account check each deposit before it changes its balance.",
    "use": "Many accounts share the same rules but keep separate balances.",
    "avoid": "A single calculation has no information to keep afterwards.",
    "why": "A bank needs to stop negative deposits from taking money out. Each account should enforce that rule on its own.",
    "how": "Make an account from the class. A method is a named action on an object. The deposit method checks the amount, and getBalance lets us read the result.",
    "mistakes": "Checking only that the amount is not zero still allows negative numbers. Accept only amounts above zero.",
    "uses": "Banking apps use separate accounts. A library can keep a separate loan record for each book."
  },
  "id": "oop",
  "title": "OOP",
  "realWorld": "Keeping a bank balance private",
  "code": {
    "java": [
      ["class Main {", "A class groups related code under one name. Main holds the steps that start this program. No values change here."],
      ["  public static void main(String[] args) {", "The program starts inside main. This groups the steps the computer should run first. No numbers have changed yet."],
      ["    Account a = new Account();", "Make one account and call it a. We need a place to keep deposits together. Its balance starts at 0."],
      ["    a.deposit(50);", "Ask the account to add 50. This uses its deposit rule instead of changing the balance directly. The balance rises from 0 to 50."],
      ["    a.deposit(-10);", "Try to deposit a negative amount. This tests whether the account blocks a bad deposit. The balance stays at 50."],
      ["    System.out.println(a.getBalance());", "Ask the account for its balance and show it. We need to check that the bad deposit had no effect. The screen shows 50."],
      [
        "  }",
        ""
      ],
      [
        "}",
        ""
      ],
      ["class Account {", "Define Account, a plan for making accounts. It keeps the amount and its rules together. Each new account gets its own balance."],
      ["  private int balance;", "Give each account a whole number called balance. Private means only code inside Account can change it directly. Java starts it at 0."],
      ["  void deposit(int amount) {", "Define deposit, a named action that takes an amount. This gives every deposit the same check. The first call supplies 50 and the next supplies negative 10."],
      ["    if (amount > 0) balance += amount;", "Add the amount only if it is above zero. This keeps a bad deposit from taking money out. The balance becomes 50 and stays there."],
      [
        "  }",
        ""
      ],
      ["  int getBalance() { return balance; }", "Send the current balance back to whoever asked for it. This lets other code read the amount safely. The answer is 50 and the balance stays the same."],
      [
        "}",
        ""
      ]
    ]
  },
  "bridge": "",
  "predict": {
    "question": "What balance is printed?",
    "answer": "50"
  },
  "expected": "50",
  "fix": {
    "java": "class Main {\n  public static void main(String[] args) {\n    Account a = new Account();\n    a.deposit(50);\n    a.deposit(-10);\n    System.out.println(a.getBalance());\n  }\n}\nclass Account {\n  private int balance;\n  void deposit(int amount) {\n    if (amount != 0) balance += amount;\n  }\n  int getBalance() { return balance; }\n}"
  }
};
