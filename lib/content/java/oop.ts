import type { Topic } from "../../content";

export const oop: Topic = {
  guide: {
    category: "Program structure",
    tags: "Classes,Objects,Methods,Encapsulation",
    description: "A bank account accepts a deposit of 50 and then gets a request to deposit minus 10. How can the account reject the second request?",
    overview: "Object-oriented programming, or OOP, keeps related information and actions together. A class is a plan. An object is one thing made from that plan. Here each account is an object with its own balance.",
    rule: "A field stores a value on an object. A method is a named action. Keep the balance private so outside code must use a method to change it.",
    use: "Use objects when several things have their own values but follow the same rules.",
    avoid: "A one-time sum can use a simple calculation. It does not need a whole account.",
    why: "Checking deposits in one place keeps every part of the program from having to remember the rule.",
    how: "Create one account. Ask it to deposit 50, then try minus 10. Only positive amounts reach the addition. Read the balance at the end.",
    mistakes: "A test for any amount except zero would let a negative deposit through. Check that the amount is above zero.",
    uses: "A library card can keep its own loans and check the borrowing limit each time a book is added.",
  },

  id: "oop",
  title: "OOP",

  realWorld:
    "A bank account has a balance that should not be changed randomly by other parts of an application. Instead, the account should control how money is deposited. How can a class keep its balance protected while still allowing valid deposits?",

  idea:
    "Object-oriented programming organizes code around objects. A class is a blueprint that describes the data and actions an object will have. An object is an actual instance created from that blueprint. The data an object stores is called its state, and the actions it can perform are called methods. For example, an Account class can define a balance field and a deposit() method. Each account object has its own balance, but all accounts follow the same deposit rules. Encapsulation means keeping internal data protected and allowing it to be accessed or changed through controlled methods.",

  bridge:
    "The main OOP ideas are shared across languages such as Java, Python, Go, C++ and Rust, but each language implements them differently. Java and Python support classes and objects directly. Go commonly uses structs with methods and interfaces rather than traditional classes. Rust uses structs and impl blocks to define data and associated behavior. Regardless of the syntax, the central idea is to organize related data and behavior while controlling how that data is accessed and changed.",

  predict: {
    question: "What balance is printed after the two deposits?",
    answer: "50"
  },

  expected: "50",

  code: {
    java: [
      [
        "class Main {",
        "A class groups code under one name. Main holds the steps that start this program."
      ],
      [
        "  public static void main(String[] args) {",
        "Java starts in main, a named set of steps. Public and static let Java run it directly, and void means it sends no value back. String[] args holds any words supplied at startup."
      ],
      [
        "    Account a = new Account();",
        "The word new makes one account from the Account class. Keep it under the name a."
      ],
      [
        "    a.deposit(50);",
        "The dot asks a to run its deposit method. The account accepts 50 because it is positive."
      ],
      [
        "    a.deposit(-10);",
        "Try to deposit a negative amount. The account checks the amount and leaves the balance alone."
      ],
      [
        "    System.out.println(a.getBalance());",
        "Ask the account for its balance. Print the number it gives back."
      ],
      [
        "  }",
        "This closes main. All the starting steps have run."
      ],
      [
        "}",
        "This closes the Main class. The program needs no more steps."
      ],
      [
        "class Account {",
        "This class is the plan for an account. It keeps the amount and the actions that work with it together."
      ],
      [
        "  private int balance;",
        "The field balance holds a whole number. Private keeps outside code from changing it directly. Java starts it at zero."
      ],
      [
        "  void deposit(int amount) {",
        "Deposit accepts a whole number called amount. The word void means it gives back no value."
      ],
      [
        "    if (amount > 0) balance += amount;",
        "Only an amount above zero passes this test. The sign += adds it to the balance and saves the result."
      ],
      [
        "  }",
        "This closes deposit. The balance stays with the account between calls."
      ],
      [
        "  int getBalance() { return balance; }",
        "The word int says the result is a whole number. Return sends the current balance back without changing it."
      ],
      [
        "}",
        "This closes Account. Each new account gets its own balance."
      ]
    ]
  },

  fix: {
    java:
      "class Main {\n" +
      "  public static void main(String[] args) {\n" +
      "    Account a = new Account();\n" +
      "    a.deposit(50);\n" +
      "    a.deposit(-10);\n" +
      "    System.out.println(a.getBalance());\n" +
      "  }\n" +
      "}\n" +
      "class Account {\n" +
      "  private int balance;\n" +
      "  void deposit(int amount) {\n" +
      "    if (amount != 0) balance += amount;\n" +
      "  }\n" +
      "  int getBalance() { return balance; }\n" +
      "}"
  }
};
