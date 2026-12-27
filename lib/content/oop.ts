import type { Topic } from "../content";

export const oop: Topic = {
  guide: {
    category: "Program structure",
    tags: "Classes,Objects,Methods,Encapsulation",

    description:
      "Learn how to organize a program using objects. Object-oriented programming groups related data and the actions that work with that data into a single structure. This makes it easier to manage complex programs, reuse code, and keep important rules close to the information they protect.",

    overview:
      "Imagine a banking application that manages thousands of customer accounts. Every account has information, such as its balance, and actions, such as depositing or withdrawing money. Instead of keeping all these values and operations separate, we can group them together using object-oriented programming, commonly called OOP. A class acts like a blueprint that describes what an object should contain and what it can do. An object is an actual instance created from that class. For example, Account can be a class, while a customer's individual bank account is an object. Each account follows the same rules but maintains its own balance. This approach helps us organize programs around the things they represent.",

    rule:
      "Use a class when you want to group related data and behavior together. Data is usually stored in variables called fields or attributes, while actions are defined using methods. An object is created from a class and maintains its own state, meaning the values it currently holds. Keep important data private when other parts of the program should not be able to change it directly. Instead, provide methods that control how the data can be accessed or modified. For example, an Account class can keep its balance private and provide a deposit method that accepts only valid amounts.",

    use:
      "Use object-oriented programming when your application contains entities that have their own data and behavior. A banking application can create separate account objects, each with its own balance and deposit rules. A library application can represent books, members, and loan records as objects. An e-commerce application can represent products, shopping carts, and orders. Instead of writing the same operations separately for every entity, you can define the behavior once in a class and create multiple objects that follow the same structure.",

    avoid:
      "Do not create classes just to make simple code look more organized. If a program performs one small calculation and does not need to maintain related data or behavior, a simple function may be enough. Also, avoid putting unrelated responsibilities into one large class. For example, a single class should not be responsible for managing bank accounts, sending emails, and generating reports unless those responsibilities genuinely belong together. Good object-oriented design keeps related responsibilities together without making classes unnecessarily complicated.",

    why:
      "Imagine a banking application where any part of the program can directly change an account's balance. One part might accidentally add a negative deposit, while another might reduce the balance without checking whether the account has enough money. This can lead to incorrect financial records. OOP helps prevent such problems by keeping data and the rules for modifying it together. In our example, the balance is private, meaning code outside the Account class cannot change it directly. Instead, other code must use methods such as deposit(). The method checks whether the amount is valid before changing the balance. This principle is called encapsulation: protecting an object's internal data and controlling how other parts of the program interact with it.",

    how:
      "Start by identifying the thing you want to represent. In our example, it is a bank account, so we create a class named Account. Inside the class, declare a field called balance to store the account's current amount. Make this field private so outside code cannot modify it directly. Next, create a method called deposit() that accepts an amount. Before changing the balance, the method checks whether the amount is greater than zero. If it is valid, the balance increases. Finally, create a getBalance() method that returns the current balance. In the main method, create an Account object, deposit 50, attempt to deposit -10, and print the final balance. The result should be 50 because the account rejects the negative deposit.",

    mistakes:
      "A common beginner mistake is checking whether an amount is not equal to zero instead of checking whether it is greater than zero. A negative number is also not equal to zero, so that condition would allow invalid deposits. Another mistake is making every field public, which allows other parts of the program to change an object's internal data without following its rules. Beginners also sometimes confuse a class with an object. A class describes the structure and behavior, while an object is an actual instance created from that class. Remember that separate objects created from the same class generally maintain separate instance-field values. Finally, do not assume that creating a class automatically protects its data: access modifiers such as private are what restrict direct access in Java.",

    uses:
      "Object-oriented programming is widely used in real-world software. Banking applications use account objects to maintain individual balances and transaction rules. Library systems use book and loan objects to track borrowed books. E-commerce applications use product, cart, and order objects. Games use player, enemy, and weapon objects, each with its own data and actions. Enterprise applications often use classes to represent customers, employees, payments, and other business entities. OOP provides a way to organize these related responsibilities into structures that are easier to understand, extend, and maintain."
  },

  id: "oop",
  title: "OOP",

  realWorld:
    "A bank account has a balance that should not be changed randomly by other parts of an application. Instead, the account should control how money is deposited. How can a class keep its balance protected while still allowing valid deposits?",

  idea:
    "Object-oriented programming organizes code around objects. A class is a blueprint that describes the data and actions an object will have. An object is an actual instance created from that blueprint. The data an object stores is called its state, and the actions it can perform are called methods. For example, an Account class can define a balance field and a deposit() method. Each account object has its own balance, but all accounts follow the same deposit rules. Encapsulation means keeping internal data protected and allowing it to be accessed or changed through controlled methods.",

  bridge:
    "The main OOP ideas are shared across languages such as Java, Python, Go, and Rust, but each language implements them differently. Java and Python support classes and objects directly. Go commonly uses structs with methods and interfaces rather than traditional classes. Rust uses structs and impl blocks to define data and associated behavior. Regardless of the syntax, the central idea is to organize related data and behavior while controlling how that data is accessed and changed.",

  predict: {
    question:
      "The program creates an account, deposits 50, and then tries to deposit -10. The deposit method accepts only amounts greater than zero. What balance will be printed, and why?",

    answer:
      "50. The first deposit adds 50 because the amount is greater than zero. The second deposit is -10, which fails the condition amount > 0. Therefore, the method does not change the balance, and getBalance() returns 50."
  },

  expected: "50",

  code: {
    java: [
      [
        "class Main {",
        "Define a class named Main. Java organizes executable code inside classes. This class will contain the main method, which is where the program begins running. The opening curly brace marks the beginning of the class body."
      ],
      [
        "  public static void main(String[] args) {",
        "Define the main method, which is the starting point of this Java program. The public keyword makes it accessible to the Java runtime, static means it belongs to the class rather than an individual object, and void means it does not return a value. String[] args allows command-line arguments to be passed into the program. The opening curly brace begins the method body."
      ],
      [
        "    Account a = new Account();",
        "Create a new object from the Account class and store its reference in a variable named a. The Account class acts as a blueprint, while new Account() creates an actual account object. The new keyword creates the object, and the constructor initializes it. Because the balance field is an integer and has not been assigned another value, Java gives it the default value 0. We now have an account whose balance starts at zero."
      ],
      [
        "    a.deposit(50);",
        "Call the deposit() method on the account object stored in a. The dot operator allows us to access a method belonging to an object. We pass 50 as the amount to deposit. Inside the method, the account checks whether the amount is valid before adding it to the balance. Since 50 is positive, the balance changes from 0 to 50."
      ],
      [
        "    a.deposit(-10);",
        "Call the same deposit() method again, but this time pass -10. This is an invalid deposit because the amount is negative. The method checks the amount before changing the balance, so the condition fails and the balance remains 50. Notice that we do not modify the balance directly from Main. The Account object controls that operation through its method."
      ],
      [
        "    System.out.println(a.getBalance());",
        "Call getBalance() on the account object to retrieve its current balance. The method returns the stored value without modifying it. System.out.println() then displays that returned value on the screen. Since the negative deposit was rejected, the output is 50."
      ],
      [
        "  }",
        "Close the main method. All the instructions that start the program and interact with the account have now been written."
      ],
      [
        "}",
        "Close the Main class. The program's entry-point class is now complete."
      ],
      [
        "class Account {",
        "Define a class named Account. This class acts as a blueprint for creating bank account objects. It groups the account's data and the methods that control that data. Every object created from this class gets its own instance fields and can use the same methods."
      ],
      [
        "  private int balance;",
        "Declare an integer field named balance to store the account's current amount. The private keyword prevents code outside the Account class from accessing or changing this field directly. This protects the balance from uncontrolled modifications. Because it is an instance field and no initial value is provided, Java initializes it to 0 for each new Account object."
      ],
      [
        "  void deposit(int amount) {",
        "Define a method named deposit that accepts one integer parameter called amount. The void keyword means this method does not return a value. Every time another part of the program calls deposit(), this method receives the supplied amount and decides whether the account should accept it. This keeps the deposit rule in one place."
      ],
      [
        "    if (amount > 0) balance += amount;",
        "Check whether the deposit amount is greater than zero. The > operator rejects zero and negative values. If the condition is true, the += operator adds amount to the existing balance and stores the result back in balance. If the condition is false, Java skips the addition. For the first deposit, 50 is added to 0. For the second deposit, -10 is rejected, so the balance remains 50."
      ],
      [
        "  }",
        "Close the deposit method. Its validation rule and balance update are now complete. Any code that wants to deposit money must go through this method."
      ],
      [
        "  int getBalance() { return balance; }",
        "Define a method named getBalance that returns an integer. The int before the method name tells Java what type of value the method returns. The return keyword sends the current balance back to the code that called it. This method allows other parts of the program to read the balance without directly accessing the private field. It does not change the balance."
      ],
      [
        "}",
        "Close the Account class. The class now contains both the private balance field and the methods that control how the balance is accessed and modified."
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
