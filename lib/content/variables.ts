import type { Topic } from "../content";

export const variables: Topic = {
  guide: {
    category: "Fundamentals",
    tags: "Variables,Names,Values,Data types,Assignment,Arithmetic",

    description:
      "Learn how to store information using variables. A variable gives a value a meaningful name so you can access it, use it in calculations, or change it later.",

    overview:
      "Think of a variable as a labelled container in which a program keeps information. For example, when buying movie tickets, you need to remember the price of one ticket and how many tickets you want. Instead of repeatedly writing the numbers in your calculations, you can store them in variables named price and qty. A variable has a name and holds a value. In many programming languages, it also has a type that describes what kind of value it can store, such as a whole number, decimal number, or text. Once a value is stored, you can use its variable name wherever that information is needed. This makes programs easier to read, update, and maintain.",

    rule:
      "Give each variable a meaningful name and a clear purpose. Create it by declaring or assigning a value, depending on the language. Use the variable name whenever you need the stored value. For example, price = 40 stores the number 40 under the name price. You can then use price in calculations instead of writing 40 repeatedly. Remember that the assignment operator (=) stores a value in a variable; it does not mean that two values are mathematically equal.",

    use:
      "Use variables whenever your program needs to remember information and use it again. A shopping cart can store product prices and quantities. A game can store a player's score and health. A login form can store a username, and a calculator can store the numbers entered by the user. Variables are especially useful when information may change while the program is running. Instead of updating the same value in many places, you can update the variable once and use its latest value wherever needed.",

    avoid:
      "Do not create multiple variables that unnecessarily store the same information. If a value is only needed once in a simple calculation, a separate variable may not always be necessary. Also avoid unclear names such as x, a, or temp when a descriptive name would make the code easier to understand. However, short names can be appropriate in small calculations or loops where their meaning is obvious. Choose names based on what the value represents.",

    why:
      "Imagine a customer first ordering two movie tickets and then changing the order to three. Each ticket costs 40. If you store the ticket price in price and the number of tickets in qty, you only need to change qty from 2 to 3. The total calculation remains price * qty. Without variables, you might repeat the number 40 and the quantity in several places. If the price changes, updating every occurrence becomes difficult and can introduce mistakes. Variables give information a single named location that the rest of the program can refer to.",

    how:
      "Start by creating a variable named price and storing 40 in it. This represents the cost of one ticket. Next, create another variable named qty and store 2 in it. This represents the number of tickets. The expression price * qty reads both stored values and multiplies them. Since 40 multiplied by 2 equals 80, printing the expression displays 80. Notice that the multiplication does not remove or change the original values. Both variables still hold 40 and 2 after the calculation.",

    mistakes:
      "A common beginner mistake is confusing numbers with text. The value 40 is a number, while \"40\" is text because it is surrounded by quotation marks. You can multiply numeric values, but you cannot directly perform every mathematical operation between text and numbers. Another mistake is confusing assignment (=) with comparison (==). Assignment stores a value, while comparison checks whether two values are equal. Beginners also sometimes forget that variable rules differ between languages. Python allows a name to refer to different types of values at different times, while Go, Java, and Rust generally enforce types more strictly. In Rust, variables are immutable by default, meaning their stored values cannot be reassigned unless mutability is explicitly enabled.",

    uses:
      "Variables are used throughout software development. Shopping applications store product prices, quantities, discounts, and cart totals. Games store scores, player health, and movement positions. Banking applications store account balances and transaction amounts. Websites store form inputs and user preferences. Almost every program uses variables to remember information while performing its tasks."
  },

  id: "variables",
  title: "Variables",

  realWorld:
    "A shopping cart needs to remember the price of each product and how many units the customer wants. If one ticket costs 40 and the customer orders two, the total is 80. If the customer changes the quantity to three, the program can calculate the new total without changing the price.",

  idea:
    "A variable is a named place where a program stores information. The name helps you refer to that information without repeatedly writing the original value. For example, price can store 40 and qty can store 2. When you write price * qty, the program reads the values stored in both variables and multiplies them. Variables make information reusable and easier to update.",

  bridge:
    "The basic idea is the same in Python, Go, Java, and Rust: give a value a name and use that name later. The syntax differs. Python uses simple assignment and determines the type at runtime. Go uses := to declare and initialize variables inside functions, while Java declares the type explicitly using keywords such as int. Rust uses let to create a variable and infers its type from the assigned value. Rust variables are immutable by default, so changing their values requires the mut keyword.",

  predict: {
    question:
      "The variable price stores 40 and qty stores 2. The program prints price * qty. What does it print?",

    answer:
      "80. The * operator means multiplication. The program calculates 40 × 2, which equals 80."
  },

  expected: "80",

  code: {
    python: [
      [
        "price = 40",
        "Create a variable named price and store the number 40 in it. The = symbol is the assignment operator, which means the value on the right is assigned to the name on the left. Python automatically identifies 40 as an integer, which is a whole number. The variable price now refers to the value 40."
      ],
      [
        "qty = 2",
        "Create another variable named qty, short for quantity, and store the number 2 in it. This variable represents how many tickets the customer wants to buy. Python also identifies this value as an integer. We now have two separate variables: price holds 40 and qty holds 2."
      ],
      [
        "print(price * qty)",
        "Use the print() function to display a value on the screen. The * operator means multiplication. Python reads the values stored in price and qty, calculates 40 × 2, and displays 80. The calculation does not change either variable. Price still holds 40, and qty still holds 2."
      ]
    ],

    go: [
      [
        "package main",
        "Every executable Go program belongs to a package. The package name main tells Go that this package contains a program that can be run directly. This line identifies the package; it does not create any variables yet."
      ],
      [
        'import "fmt"',
        "Import the fmt package, which provides tools for formatted input and output. We need it because we will use fmt.Println() to display the calculation result."
      ],
      [
        "func main() {",
        "Define the main function, which is where an executable Go program begins running. The curly brace opens the function body. We will declare our variables and perform the calculation inside it."
      ],
      [
        "\tprice, qty := 40, 2",
        "Declare two variables named price and qty and assign them their initial values. The := operator is Go's short variable declaration. It creates the variables and lets Go infer their types from the assigned values. Both values are integers, so price stores 40 and qty stores 2."
      ],
      [
        "\tfmt.Println(price * qty)",
        "Use fmt.Println() to display the result. The * operator multiplies the values stored in price and qty. Go calculates 40 × 2 and prints 80. The calculation does not change the original variable values."
      ],
      [
        "}",
        "Close the main function. This marks the end of the instructions that the program executes when it starts."
      ]
    ],

    java: [
      [
        "class Main {",
        "Define a class named Main. Java organizes its program code inside classes. This class will contain the main method, which starts the program, and the instructions for calculating the ticket total."
      ],
      [
        "  public static void main(String[] args) {",
        "Define the main method, which is the entry point of the Java program. The public keyword makes it accessible to the Java runtime, static allows it to run without creating a Main object, and void means it does not return a value. The String[] args parameter can receive command-line arguments. The opening curly brace begins the method body."
      ],
      [
        "    int price = 40;",
        "Declare an integer variable named price and assign 40 to it. The int keyword tells Java that this variable stores whole numbers. Unlike Python, Java requires us to specify the variable's type when declaring it. The semicolon marks the end of the statement."
      ],
      [
        "    int qty = 2;",
        "Declare another integer variable named qty and assign 2 to it. This variable represents the number of tickets being purchased. Because its type is int, Java expects it to store an integer value."
      ],
      [
        "    System.out.println(price * qty);",
        "Use System.out.println() to display the calculation result. The * operator multiplies the values stored in price and qty. Java calculates 40 × 2 and prints 80. The original variables remain unchanged."
      ],
      [
        "  }",
        "Close the main method. All instructions that run when the program starts are now complete."
      ],
      [
        "}",
        "Close the Main class. The Java class definition is now complete."
      ]
    ],

    rust: [
      [
        "fn main() {",
        "Define the main function, which is where a Rust executable program starts running. The fn keyword is used to define a function, and the opening curly brace begins its body. We will create our variables and calculate the ticket total inside it."
      ],
      [
        "    let price = 40;",
        "Create a variable named price and store 40 in it using the let keyword. Rust automatically infers that 40 is an integer. By default, Rust integer literals without an explicitly specified type are usually inferred as i32 in this context. Rust variables are immutable by default, which means their values cannot be reassigned after initialization unless they are declared using mut."
      ],
      [
        "    let qty = 2;",
        "Create another variable named qty and store 2 in it. Rust infers its integer type from the assigned value and how it is used. This variable represents the number of tickets. Like price, it is immutable by default."
      ],
      [
        '    println!("{}", price * qty);',
        "Use the println! macro to display the calculation result. The curly braces inside the quotation marks are a placeholder for a value. The * operator multiplies price and qty, giving 40 × 2 = 80. The result is inserted into the placeholder and displayed on the screen. The original variables remain unchanged."
      ],
      [
        "}",
        "Close the main function. The program has now completed its calculation and displayed the result."
      ]
    ]
  },

  fix: {
    python:
      'price = "40"\nprint(price * 2)',

    go:
      'package main\nimport "fmt"\nfunc main() {\n\tvar price int = "40"\n\tfmt.Println(price * 2)\n}',

    java:
      "class Main {\n  public static void main(String[] args) {\n    int price = 40;\n    int qty = 2;\n    System.out.println(price + qty);\n  }\n}",

    rust:
      'fn main() {\n    let price = 40;\n    let qty = 2;\n    println!("{}", price + qty);\n}'
  }
};
