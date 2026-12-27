import type { Topic } from "../content";

export const conditions: Topic = {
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
    question:
      "The order amount is exactly $50. The shop offers free delivery for orders of $50 or more. Which message will the program display: Free or Paid? Why?",

    answer:
      "Free. The condition uses >=, which means greater than or equal to. Since 50 is equal to 50, the condition evaluates to true. Therefore, the if branch executes and the else branch is skipped."
  },

  expected: "Free",

  fixTask:
    "The shop offers free delivery on orders worth $50 or more. However, the current program incorrectly charges delivery when the bill is exactly $50. Run the code, identify the incorrect comparison operator and change only that operator. Your solution should make $49 display Paid, while both $50 and $51 display Free.",

  code: {
    python: [
      [
        "total = 50",
        "Create a variable named total and store the number 50 in it. This represents the customer's order amount. We will use this value to decide whether the customer qualifies for free delivery. Notice that the amount is exactly at the shop's minimum requirement."
      ],
      [
        "if total >= 50:",
        "This is the condition. The if keyword tells Python that we want to make a decision. The expression total >= 50 checks whether the order amount is greater than or equal to 50. The result will be either True or False. Since total is 50, the condition is True. The colon (:) tells Python that the instructions belonging to this if block are about to begin."
      ],
      [
        '    print("Free")',
        "This instruction belongs to the if block because it is indented. It displays Free when the condition evaluates to True. Since our order amount is exactly 50, this instruction executes. Python then skips the else block because one branch has already been selected."
      ],
      [
        "else:",
        "The else keyword defines an alternative path. Python executes this block only when the if condition evaluates to False. In our example, the condition is True, so Python skips everything inside this block."
      ],
      [
        '    print("Paid")',
        "Display Paid when the order amount is below 50 and does not qualify for free delivery. This instruction executes only when the if condition is False. Since our current amount is 50, this line is skipped."
      ]
    ],

    go: [
      [
        "package main",
        "Every executable Go program belongs to a package. The package name main tells Go that this package contains an executable program. Think of it as identifying the type of program we are building."
      ],
      [
        'import "fmt"',
        "Import the fmt package, which provides functions for displaying text and other formatted output. We need this package because we will use fmt.Println() to show whether the customer gets free or paid delivery."
      ],
      [
        "func main() {",
        "The main function is the starting point of an executable Go program. When you run the program, execution begins here. The curly brace opens the function body, where we will write our instructions."
      ],
      [
        "    total := 50",
        "Create a variable named total and store the number 50 in it. The := operator tells Go to declare the variable and automatically determine its type from the assigned value. Since 50 is a whole number, Go infers the type int. This value represents the customer's order amount."
      ],
      [
        "    if total >= 50 {",
        "The if keyword starts our decision. The expression total >= 50 checks whether the order amount is at least 50. Since total contains 50, the expression evaluates to true. The opening curly brace begins the block that will execute when the condition is true."
      ],
      [
        '        fmt.Println("Free")',
        "Display Free using fmt.Println(). This instruction belongs to the if block and executes because the condition is true. The customer qualifies for free delivery."
      ],
      [
        "    } else {",
        "The closing brace ends the if block. The else keyword introduces the alternative path, which runs when the condition is false. The next opening brace begins the else block. Since our order qualifies, Go skips this block."
      ],
      [
        '        fmt.Println("Paid")',
        "Display Paid when the order amount is below 50. This instruction executes only if the condition is false. For our current amount of 50, this line is skipped."
      ],
      [
        "    }",
        "Close the conditional statement. Both the if and else branches are now complete. Only the branch selected by the condition has been executed."
      ],
      [
        "}",
        "Close the main function. The program has finished making its delivery decision."
      ]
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
        "Java organizes code using classes. Here, we create a class named Main, which contains the code for our program. The opening curly brace begins the class body."
      ],
      [
        "    public static void main(String[] args) {",
        "This is the main method, where Java starts executing our program. The public and static keywords are part of the method declaration, void means it does not return a value, and String[] args allows the program to receive command-line arguments. The opening curly brace begins the method body."
      ],
      [
        "        int total = 50;",
        "Create an integer variable named total and store the value 50 in it. Unlike Go or Rust, Java requires us to specify the variable's type explicitly. The int keyword tells Java that total stores a whole number. This represents the customer's order amount."
      ],
      [
        "        if (total >= 50) {",
        "Check whether total is greater than or equal to 50. The if keyword starts the decision, and parentheses contain the condition Java must evaluate. Since total is 50, the condition evaluates to true. The opening curly brace begins the if block."
      ],
      [
        '            System.out.println("Free");',
        "Display Free on the screen. System.out.println() is Java's standard way of printing text followed by a new line. This instruction executes because the condition is true."
      ],
      [
        "        } else {",
        "Close the if block and introduce an alternative path using else. This block executes when the condition evaluates to false. The opening curly brace begins the alternative block."
      ],
      [
        '            System.out.println("Paid");',
        "Display Paid when the order amount is below 50. This instruction executes only when the if condition is false. Since the current amount is 50, Java skips this line."
      ],
      [
        "        }",
        "Close the conditional statement. The if and else blocks are now complete. Only the selected branch has executed."
      ],
      [
        "    }",
        "Close the main method. The instructions inside the method have finished executing."
      ],
      [
        "}",
        "Close the Main class. The Java program's class definition is now complete."
      ]
    ]
  },

  fix: {
    python:
      'total = 50\nif total > 50:\n    print("Free")\nelse:\n    print("Paid")',

    go:
      'package main\nimport "fmt"\nfunc main() {\n    total := 50\n    if total > 50 {\n        fmt.Println("Free")\n    } else {\n        fmt.Println("Paid")\n    }\n}',

    rust:
      'fn main() {\n    let total = 50;\n    if total > 50 {\n        println!("Free");\n    } else {\n        println!("Paid");\n    }\n}',

    java:
      'class Main {\n    public static void main(String[] args) {\n        int total = 50;\n        if (total > 50) {\n            System.out.println("Free");\n        } else {\n            System.out.println("Paid");\n        }\n    }\n}'
  }
};
