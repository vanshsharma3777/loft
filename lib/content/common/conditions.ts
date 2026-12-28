import type { Topic } from "../../content";

export const conditions: Topic = {
  guides: {
    python: {
      category: "Basics",
      tags: "If,Else",
      description: "Delivery is free for orders of 50 or more. Does an order of exactly 50 qualify?",
      overview: "A condition is a test with a yes or no answer. An if statement runs a step when the test passes.",
      rule: "Indent a step by moving it to the right with spaces. This tells Python which choice it belongs to.",
      use: "Use a condition when a decision changes the next step.",
      avoid: "Skip the test if the same thing always happens.",
      why: "A clear test gives every customer the same deal.",
      how: "Compare the order total to the limit and print one message.",
      mistakes: "Using > alone leaves out exactly 50.",
      uses: "A booking system can check whether a seat is free.",
    },
    java: {
      category: "Control flow",
      tags: "If,Else,Comparison,Decision Making",
      description: "An order gets free delivery at 50 or more. Does a customer who spends exactly 50 qualify?",
      overview: "A condition is a question with a yes or no answer. Java calls the two answers true and false. Here the question is whether the total reaches the free delivery limit.",
      rule: "Run the if steps when the test is true. Use else for the other case.",
      use: "Choose between two messages when a price reaches a limit.",
      avoid: "If the message is always the same, print it once without a test.",
      why: "A single rule makes the checkout agree with the offer, even at exactly 50.",
      how: "Compare the order with 50. If it reaches that amount, print Free. Otherwise print Paid.",
      mistakes: "The sign > leaves out 50. Use >= to include it. Try 49, 50 and 51.",
      uses: "A library can check whether a book is late. A game can check whether a player has enough points.",
    },
  },
  guide: {
    category: "Control flow",
    tags: "If,Else,Comparison,Decision Making",

    description:
      "Learn how to make decisions in a program. Conditions allow your program to check whether something is true or false and choose which instructions to execute based on the result. They help programs respond differently to different situations instead of always following the same sequence of instructions.",

    overview:
      "Imagine you are ordering food online. A shop offers free delivery when your order is worth $50 or more. If your order is $60, you get free delivery. If it is $30, you have to pay a delivery fee. But how does the application decide what to do? It checks a condition. In programming, a condition is an expression that produces one of two results: true or false. The program evaluates the condition and chooses what to do next based on that result. These different execution paths are called branches. This process is known as conditional logic or decision-making. Without conditions, a program would simply execute instructions one after another without being able to make decisions based on changing information.",

    rule:
      "Use an if statement whenever you want your program to execute instructions only when a particular condition is true. The program first evaluates the condition. If the result is true, it executes the instructions inside the if block. If the result is false, it skips that block and can execute the else block instead. You can also use else if when you need to check multiple conditions. For example, you might check whether a student scored above 90, above 75 or below those values. In a standard if-else chain, only the first matching branch executes. If no condition matches and an else block exists, that block runs.",

    use:
      "Use conditions whenever the next action in your program depends on a particular value or situation. For example, an online store checks whether an order qualifies for free delivery, a login system checks whether the entered password is correct, and a banking application checks whether an account has enough balance before allowing a withdrawal. Educational platforms use conditions to determine whether a student has passed an exam. Games use them to check whether a player has won, lost or unlocked a new level. Whenever your program needs to make a decision, conditional statements are useful.",

    avoid:
      "Do not use conditions when every instruction needs to execute regardless of the situation. For example, if you simply want to display three messages one after another, you do not need an if statement. Also, avoid creating complicated nested if statements when a simpler if-else or else-if structure can solve the problem. Too many unnecessary conditions make programs harder to read, understand and maintain. Before writing a condition, ask yourself whether the program actually needs to choose between different actions.",

    why:
      "Consider an online store that offers free delivery on orders worth $50 or more. The checkout system needs to decide whether to charge the customer for delivery. If the bill is $65, delivery should be free. If the bill is $35, the customer should pay the delivery fee. But what happens when the bill is exactly $50? It should still qualify for free delivery. This is where comparison operators become important. If you use >, the condition only accepts values greater than $50. If you use >=, it also accepts exactly $50. A small difference in the comparison operator can completely change how your program behaves. Conditions allow applications to handle these situations automatically and consistently.",

    how:
      "Start by identifying the information your program needs to check. In our example, that information is the order amount, stored in a variable called total. Next, identify the rule: orders worth $50 or more qualify for free delivery. Write a condition using total >= 50. The >= operator means greater than or equal to. The program compares total with 50 and produces either true or false. If the result is true, the instructions inside the if block execute and the program displays Free. Otherwise, the else block executes and displays Paid. Try changing total to 49, 50 and 51. Observe how the program behaves in each situation. This is called testing boundary values, and it is an important habit when writing conditions.",

    mistakes:
      "A common beginner mistake is using > instead of >=. The > operator means strictly greater than, so an order worth exactly $50 would not qualify for free delivery. Another mistake is confusing = with ==. In many programming languages, a single = assigns a value, while == checks whether two values are equal. Beginners also sometimes forget that an else block only executes when the preceding if condition is false. Another common issue is writing conditions that do not cover every possible situation. For example, a program might handle orders above $50 but forget what should happen below that amount. Always test three important cases: a value below the limit, the exact limit and a value above the limit. Also remember that indentation matters in Python, while braces define blocks in Go, Rust and Java.",

    uses:
      "Conditions are used in almost every real-world application. Online stores use them to calculate delivery charges, apply discounts and check product availability. Login systems verify passwords and display warnings when credentials are incorrect. Banking applications check account balances before processing transactions. Educational platforms determine grades and passing status. Social media applications check whether a user is logged in before allowing access to certain features. Even games use conditions to detect collisions, check player health and determine whether someone has won or lost."
  },

  id: "conditions",
  title: "Conditions",

  realWorld:
    "A shop offers free delivery on orders of $50 or more. Your bill is exactly $50. Should you pay for delivery? Think about which comparison operator would make this decision correctly.",

  idea:
    "A condition is a question that produces either true or false. The if statement checks that result and decides which instructions to execute. If the condition is true, the if branch runs. Otherwise, the else branch runs. These different execution paths are called branches. The program chooses the appropriate path instead of executing both.",

  bridge:
    "All four languages use conditions to make decisions, but their syntax is slightly different. Python uses a colon and indentation to define blocks. Go, Rust and Java use curly braces. Go uses := for declaring a variable with its initial value, Rust uses let, and Java requires you to specify the variable's type.",

  differences: {
    python:
      "Python uses a colon (:) after the condition and indentation to show which instructions belong to the if and else blocks. It uses print() to display output.",

    go:
      "Go uses curly braces to define the if and else blocks. The := operator declares a variable and assigns its initial value. You do not need parentheses around the condition.",

    rust:
      "Rust uses let to declare variables and curly braces to define conditional blocks. It uses println!() to display output. The semicolon marks the end of most statements.",

    java:
      "Java uses curly braces to define blocks and parentheses around the condition. Variables generally require an explicitly declared type, such as int for whole numbers. System.out.println() displays output."
  },

  predict: {
    question: "Does the program print Free or Paid for an order of $50?",
    answer: "Free"
  },

  expected: "Free",

  fixTask:
    "The shop offers free delivery on orders worth $50 or more. However, the current program incorrectly charges delivery when the bill is exactly $50. Run the code, identify the incorrect comparison operator and change only that operator. Your solution should make $49 display Paid, while both $50 and $51 display Free.",

  code: {
    python: [
      ["total = 50","Save the order amount. This is exactly the free delivery limit."],
      ["if total >= 50:","The sign >= means greater than or equal to. The colon starts the steps for a yes answer."],
      ["    print(\"Free\")","Show Free when the total meets the rule. The spaces put this step inside the choice."],
      ["else:","Use this other choice if the test failed. Only one choice runs."],
      ["    print(\"Paid\")","Show Paid for a smaller order. Try a total of 49 to reach this line."],
    ],

    rust: [
      [
        "fn main() {",
        "The main function is where an executable Rust program begins. The fn keyword defines a function, and the opening curly brace starts its body. All the instructions for our delivery decision will be written here."
      ],
      [
        "    let total = 50;",
        "Create a variable named total and store the number 50 in it. The let keyword declares a variable in Rust. Since we are not changing this value later, it does not need the mut keyword. Rust automatically determines that the value is an integer."
      ],
      [
        "    if total >= 50 {",
        "Check whether the order amount is greater than or equal to 50. The >= operator includes values that are exactly equal to the limit. Since total is 50, the condition evaluates to true. The opening curly brace starts the block that runs when this condition is satisfied."
      ],
      [
        '        println!("Free");',
        "Display Free on the screen using Rust's println! macro. The exclamation mark is important because println! is a macro rather than a regular function. This instruction runs because the condition evaluated to true."
      ],
      [
        "    } else {",
        "Close the if block and introduce an alternative branch using else. Rust executes this branch when the condition is false. The opening curly brace starts the instructions belonging to that alternative path."
      ],
      [
        '        println!("Paid");',
        "Display Paid when the order amount is below 50. This line executes only when the condition is false. Since our order amount is exactly 50, Rust skips this instruction."
      ],
      [
        "    }",
        "Close the conditional statement. The program has completed its decision and only one of the two branches has executed."
      ],
      [
        "}",
        "Close the main function. The program has finished executing."
      ]
    ],

    java: [
      [
        "class Main {",
        "A class groups code under one name. Main holds the steps that start this program."
      ],
      [
        "    public static void main(String[] args) {",
        "Java starts in main, a named set of steps. Public and static let Java run it directly, and void means it sends no value back. String[] args holds any words supplied at startup."
      ],
      [
        "        int total = 50;",
        "Store the order total in a whole number named total. The test below uses this amount."
      ],
      [
        "        if (total >= 50) {",
        "The sign >= means greater than or equal to. Run the steps inside the braces if the order is at least 50."
      ],
      [
        '            System.out.println("Free");',
        "Print Free when the order qualifies. An order of exactly 50 passes the test."
      ],
      [
        "        } else {",
        "The first brace ends the free delivery steps. The word else starts the other choice."
      ],
      [
        '            System.out.println("Paid");',
        "Print Paid for a smaller order. Java skips this line when the test succeeds."
      ],
      [
        "        }",
        "This ends the second choice. The program continues here after either choice."
      ],
      [
        "    }",
        "This closes main. All the starting steps have run."
      ],
      [
        "}",
        "This closes the Main class. The program needs no more steps."
      ]
    ]
  },

  fix: {
    python:
      'total = 50\nif total > 50:\n    print("Free")\nelse:\n    print("Paid")',

    rust:
      'fn main() {\n    let total = 50;\n    if total > 50 {\n        println!("Free");\n    } else {\n        println!("Paid");\n    }\n}',

    java:
      'class Main {\n    public static void main(String[] args) {\n        int total = 50;\n        if (total > 50) {\n            System.out.println("Free");\n        } else {\n            System.out.println("Paid");\n        }\n    }\n}'
  }
};

export const goConditions: Topic = {
  guide: {
    category: "Basics",
    tags: "Conditions,Go",
    description: "Delivery is free from 50 up. What happens at exactly 50?",
    overview: "A condition is a test that gives a yes or no answer. The word if chooses what to do when the answer is yes.",
    rule: "Use else for the other choice.",
    use: "Check whether a customer qualifies for a deal.",
    avoid: "Skip the test when both choices do the same thing.",
    why: "A clear rule gives customers the same deal.",
    how: "Compare the order with the limit and print one result.",
    mistakes: "Using > leaves out the exact limit. Include the equals sign.",
    uses: "A ticket office can check whether seats remain.",
  },
  id: "conditions",
  title: "Conditions",
  realWorld: "Delivery is free from 50 up. What happens at exactly 50?",
  idea: "Use else for the other choice.",
  bridge: "Python groups steps with spaces. Go puts each group inside braces.",
  predict: { question: "Which delivery message appears?", answer: "Free" },
  expected: "Free",
  code: {
    go: [
      ["package main", "A package groups Go code. The name main marks a program you can run."],
      ["import \"fmt\"", "Import makes another package available. The fmt package has tools for printing."],
      ["func main() {", "The word func defines a function, a named group of steps. Go starts in main and the brace opens its steps."],
      ["\ttotal := 50", "Store the order amount. Try changing it to 49 later."],
      ["\tif total >= 50 {", "The sign >= includes the limit itself. Enter this group if the test passes."],
      ["\t\tfmt.Println(\"Free\")", "Show the free delivery message. Only the first choice reaches this line."],
      ["\t} else {", "Close the first group and open the other one. This part runs if the test failed."],
      ["\t\tfmt.Println(\"Paid\")", "Show that delivery costs extra. This only happens below the limit."],
      ["\t}", "End the choice. Both paths continue here."],
      ["}", "Close the main function. The program ends when main returns."],
    ],
  },
  fix: { go: "package main\nimport \"fmt\"\n\nfunc main() {\n    temp := 0\n    if temp > 0 {\n        fmt.Println(\"Ice\")\n    } else {\n        fmt.Println(\"Water\")\n    }\n}" },
};
