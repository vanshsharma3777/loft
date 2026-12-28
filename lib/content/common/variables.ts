import type { Topic } from "../../content";

export const variables: Topic = {
  guides: {
    python: {
      category: "Basics",
      tags: "Names,Values",
      description: "Two tickets cost 40 each. How much do you pay?",
      overview: "A variable is a name for a value. You can use the name again in a calculation.",
      rule: "Use = to give a name a value.",
      use: "Use a name when a number has a job.",
      avoid: "Skip extra names for steps that already read clearly.",
      why: "You can change the price without rewriting the bill.",
      how: "Store the cost and count, then multiply.",
      mistakes: "Python treats Price and price as different names.",
      uses: "A shop can calculate a bill for any quantity.",
    },
    java: {
      category: "Fundamentals",
      tags: "Variables,Names,Values,Data types,Assignment,Arithmetic",
      description: "A shop sells two notebooks at 40 each. How can a program work out the bill when the price changes?",
      overview: "A variable gives a value a name. Think of a price tag that you can replace. Here price holds the cost of one notebook and qty holds how many you buy.",
      rule: "Give each value a clear name. Write int for a whole number and use = to store a value.",
      use: "Name a price or a quantity when you need to use it in a calculation.",
      avoid: "Avoid names like x when a word like price explains the job.",
      why: "If the price changes, you only need to update one line. The calculation can stay the same.",
      how: "Store the price and the quantity. Multiply them with the star sign and print the result.",
      mistakes: "The quotes in \"40\" make it text. Use 40 without quotes to multiply it as a number.",
      uses: "A shop uses the same calculation for each line on a receipt.",
    },
  },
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
    question: "The variable price stores 40 and qty stores 2. The program prints price * qty. What does it print?",
    answer: "80"
  },

  expected: "80",

  code: {
    python: [
      ["price = 40","Store 40 under the name price. This is the cost of one ticket."],
      ["qty = 2","Give the number of tickets a name. Here qty means quantity."],
      ["print(price * qty)","The star multiplies the two values. The print command shows the answer."],
    ],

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
        "    int price = 40;",
        "Give the name price to the cost of one item. The word int means a whole number, and = stores 40 in price."
      ],
      [
        "    int qty = 2;",
        "The name qty is short for quantity, or how many items we have. Store two because the customer buys two items."
      ],
      [
        "    System.out.println(price * qty);",
        "The star multiplies the price by the quantity. System.out.println shows the result on the screen."
      ],
      [
        "  }",
        "This closes main. All the starting steps have run."
      ],
      [
        "}",
        "This closes the Main class. The program needs no more steps."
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

    java:
      "class Main {\n  public static void main(String[] args) {\n    int price = 40;\n    int qty = 2;\n    System.out.println(price + qty);\n  }\n}",

    rust:
      'fn main() {\n    let price = 40;\n    let qty = 2;\n    println!("{}", price + qty);\n}'
  }
};

export const goVariables: Topic = {
  guide: {
    category: "Basics",
    tags: "Variables,Go",
    description: "Two tickets cost 40 each. What is the bill?",
    overview: "A variable gives a value a name. Use the name again when you need the value.",
    rule: "Inside a function, := creates a new variable and gives it a value.",
    use: "Name prices and counts that can change.",
    avoid: "Skip a new name when the old one still fits.",
    why: "Changing one price updates the whole calculation.",
    how: "Save the cost and count together, then multiply.",
    mistakes: "Use = to change a name you already made. Two old names alone cannot use := again.",
    uses: "A checkout multiplies a price by a quantity.",
  },
  id: "variables",
  title: "Variables",
  realWorld: "Two tickets cost 40 each. What is the bill?",
  idea: "Inside a function, := creates a new variable and gives it a value.",
  bridge: "Python uses = for a new name. Go can create two names at once with :=.",
  predict: { question: "What is the bill?", answer: "80" },
  expected: "80",
  code: {
    go: [
      ["package main", "A package groups Go code. The name main marks a program you can run."],
      ["import \"fmt\"", "Import makes another package available. The fmt package has tools for printing."],
      ["func main() {", "The word func defines a function, a named group of steps. Go starts in main and the brace opens its steps."],
      ["\tprice, qty := 40, 2", "The name price gets 40. The name qty stands for quantity and gets 2."],
      ["\tfmt.Println(price * qty)", "The star means multiply. Println shows the answer and starts a new line."],
      ["}", "Close the main function. The program ends when main returns."],
    ],
  },
  fix: { go: "package main\nimport \"fmt\"\n\nfunc main() {\n    seats := 36\n    taken := 9\n    free := seats - taken\n    fmt.Println(seats - free)\n}" },
};
