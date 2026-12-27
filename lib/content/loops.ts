
import type { Topic } from "../content";

export const loops: Topic = {
  guide: {
    category: "Control flow",
    tags: "Repetition,Counting,Totals,For,While",

    description:
      "Learn how to repeat instructions using loops. A loop allows your program to execute the same block of code multiple times without writing those instructions again. Loops are useful when working with collections, counting values, processing data, or repeating an operation until a condition is satisfied.",

    overview:
      "Imagine a shop that records its sales every day. On Monday, it sells items worth $1, on Tuesday $2, and on Wednesday $3. You want to calculate the total sales for all three days. You could write a separate instruction for every day, but what if you needed to process sales for an entire year? Writing hundreds of separate instructions would be repetitive and difficult to maintain. This is where loops become useful. A loop repeats a set of instructions while following a particular rule. Each repetition is called an iteration. During every iteration, the program can work with a different value and update a result. In our example, the loop processes one day's sales at a time and adds them to a running total. Once all three days have been processed, the loop stops and the program displays the final amount.",

    rule:
      "Use a loop when you need to perform the same operation multiple times. Before starting a loop, initialize any variables that must keep their values across iterations. For example, set total to zero before the loop begins. Inside the loop, add the current value to total. A traditional for loop usually has three important parts: initialization, a condition, and an update. Initialization sets the starting value, the condition decides whether another iteration should run, and the update changes the loop variable after each iteration. A while loop checks its condition before every iteration, while a do-while loop executes its body at least once before checking the condition.",

    use:
      "Use loops whenever you need to repeat similar operations for multiple values. A shopping application uses a loop to calculate the total price of every item in a cart. A photo editor processes every image in a folder. A banking application can process multiple transactions. A game can repeatedly update player movement while the game is running. Loops are also useful for counting numbers, searching through collections, displaying repeated messages, and processing large amounts of data.",

    avoid:
      "Do not use a loop when an instruction needs to execute only once. For example, if you only want to display a welcome message, a simple print statement is enough. Also, avoid loops when every item requires completely different operations and there is no meaningful repetition. Be careful not to create unnecessary infinite loops. A loop should have a clear stopping condition, and if its condition depends on a variable that changes, make sure that variable is updated correctly.",

    why:
      "Imagine a shop records sales for 365 days. Each day, the application needs to add the day's sales to the previous total. Without loops, you would need hundreds of separate addition instructions. A loop allows you to write the addition operation once and repeat it for every day. This makes the program shorter, easier to maintain, and less likely to contain repeated mistakes. Loops also make programs flexible. If the shop starts recording sales for 500 days instead of 365, you can change the loop's stopping condition rather than rewriting hundreds of instructions.",

    how:
      "Start by creating a variable called total and initialize it to zero. This variable will store the running sum of all sales. Next, create a loop that processes the numbers 1 through 3. During each iteration, the loop variable i represents the current day's sales. Add i to total using total += i. After the first iteration, total becomes 1. After the second, it becomes 3. After the third, it becomes 6. Once the loop has processed all three values, it stops. Finally, print total to display the result. Pay attention to where total is declared: it must be outside the loop so its previous value is preserved between iterations. Try changing the range to include more numbers and observe how the final total changes.",

    mistakes:
      "A common beginner mistake is initializing the total variable inside the loop. If you reset total to zero during every iteration, the program loses the values accumulated in previous iterations. Another common mistake is using an incorrect stopping condition. For example, using i < 3 instead of i <= 3 would skip the final value 3. Beginners also sometimes forget to update the loop variable in a while loop, which can cause an infinite loop. In a do-while loop, remember that the body executes at least once, even if the condition is initially false. Always check the starting value, stopping condition, update operation, and whether the final intended value is included.",

    uses:
      "Loops are used throughout software development. Shopping applications calculate cart totals by processing every item. Photo editors apply transformations to every image in a folder. Banking systems process multiple transactions. Educational applications calculate averages from student marks. Games repeatedly update movement, animations, and player states. Search systems examine records one by one until they find a match. Whenever a program needs to perform a similar operation across multiple values, loops are useful."
  },

  id: "loops",
  title: "Loops",

  realWorld:
    "A shop records daily sales of $1, $2, and $3 over three days. Instead of adding each day's sales manually, use a loop to process one day at a time and calculate the total.",

  idea:
    "A loop repeats a block of instructions multiple times. Each repetition is called an iteration. A loop variable can represent the current item or number being processed. During every iteration, the program executes the instructions inside the loop and can update variables such as a running total. The loop continues according to its stopping condition. Once that condition is no longer satisfied, execution moves to the first instruction after the loop. In our example, the loop processes 1, 2, and 3, adding each value to total. The final result is 6.",

  bridge:
    "All four languages support loops, but their syntax differs slightly. Python uses range(1, 4), which produces 1, 2, and 3 because the ending value is excluded. Go and Java commonly use a traditional for loop with initialization, condition, and update sections. Rust uses 1..=3 to include both endpoints. Although the syntax differs, each loop performs the same job: process values one at a time and stop when all intended iterations are complete.",

  predict: {
    question:
      "The loop processes the numbers 1, 2, and 3. It starts with total = 0 and adds each number to total. What will the final total be after the loop finishes?",

    answer:
      "6. The first iteration adds 1, making total equal to 1. The second adds 2, making total equal to 3. The third adds 3, making total equal to 6. After processing all three values, the loop stops and prints 6."
  },

  expected: "6",

  code: {
    python: [
      [
        "total = 0",
        "Create a variable named total and initialize it to zero. This variable stores the running sum of all the sales. We start with zero because no days have been processed yet. We declare it before the loop so its value can be preserved and updated across all iterations."
      ],
      [
        "for i in range(1, 4):",
        "Start a for loop. The range(1, 4) expression generates the numbers 1, 2, and 3. Python includes the starting value but excludes the ending value, so 4 is not included. During each iteration, the variable i receives the next number. The loop therefore runs three times, once for each day. The colon marks the beginning of the loop body."
      ],
      [
        "    total += i",
        "Add the current value of i to total. The += operator is a shorter way of writing total = total + i. During the first iteration, total becomes 1. During the second, it becomes 3. During the third, it becomes 6. Because total was created outside the loop, its previous value is preserved between iterations."
      ],
      [
        "print(total)",
        "Display the final value of total after the loop finishes. Python reaches this line only after all three iterations have completed. The final sum is 1 + 2 + 3, so the screen displays 6."
      ]
    ],

    go: [
      [
        "package main",
        "Every executable Go program belongs to a package. The package name main tells Go that this package contains an executable program. It identifies where the program's execution begins when the compiled program runs."
      ],
      [
        'import "fmt"',
        "Import the fmt package, which provides functions for displaying text and formatted output. We need this package because we will use fmt.Println() to display the final total."
      ],
      [
        "func main() {",
        "Define the main function, which is the starting point of an executable Go program. The func keyword declares a function, and main is its name. The opening curly brace begins the function body, where we will write the instructions."
      ],
      [
        "\ttotal := 0",
        "Create a variable named total and initialize it to zero. The := operator declares the variable and allows Go to infer its type from the assigned value. Since 0 is an integer, Go infers the type int. We declare total before the loop so its value can accumulate across all iterations."
      ],
      [
        "\tfor i := 1; i <= 3; i++ {",
        "Start a traditional Go for loop. It has three sections separated by semicolons. First, i := 1 initializes the loop variable with the starting value 1. Second, i <= 3 is the condition checked before every iteration. Third, i++ increases i by one after each iteration. This means the loop processes 1, 2, and 3. When i becomes 4, the condition becomes false and the loop stops."
      ],
      [
        "\t\ttotal += i",
        "Add the current value of i to total. The += operator adds the current number to the existing total and stores the result back in total. The value changes from 0 to 1, then 3, and finally 6. This is how the program maintains a running sum."
      ],
      [
        "\t}",
        "Close the loop body. Go returns to the loop's update section, increases i by one, and checks the condition again. When i reaches 4, the condition is false and execution continues after the loop."
      ],
      [
        "\tfmt.Println(total)",
        "Display the final value of total using fmt.Println(). This instruction runs after the loop has completed all three iterations. The calculated sum is 6, so the program prints 6."
      ],
      [
        "}",
        "Close the main function. The program has completed its calculation and displayed the final total."
      ]
    ],

    rust: [
      [
        "fn main() {",
        "Define the main function, where an executable Rust program begins. The fn keyword declares a function named main. The opening curly brace starts its body, where we will write the instructions for calculating the total."
      ],
      [
        "    let mut total = 0;",
        "Create a variable named total and initialize it to zero. The let keyword declares a variable in Rust. The mut keyword makes the variable mutable, meaning its value can change later. We need mut because the loop will repeatedly add values to total. Rust automatically infers its integer type from the assigned value."
      ],
      [
        "    for i in 1..=3 {",
        "Start a for loop that processes the numbers from 1 through 3. The expression 1..=3 creates an inclusive range, meaning both 1 and 3 are included. During each iteration, i receives the next value in the range. The loop therefore runs three times with i equal to 1, 2, and 3."
      ],
      [
        "        total += i;",
        "Add the current value of i to total. The += operator adds the current number to the existing total. The value changes from 0 to 1, then 3, and finally 6. The semicolon marks the end of this statement."
      ],
      [
        "    }",
        "Close the loop body. Rust moves to the next value in the range and repeats the instructions. Once all values have been processed, the loop ends and execution continues after the closing brace."
      ],
      [
        '    println!("{}", total);',
        "Display the final value of total using the println! macro. The curly braces inside the string act as a placeholder where Rust inserts the value of total. Since the loop calculated 6, the program prints 6."
      ],
      [
        "}",
        "Close the main function. The program has finished calculating and displaying the total."
      ]
    ],

    java: [
      [
        "class Main {",
        "Define a class named Main. Java organizes executable code inside classes. This class contains the main method, which is where the program starts running. The opening curly brace begins the class body."
      ],
      [
        "  public static void main(String[] args) {",
        "Define the main method, which is the entry point of this Java program. The public keyword makes it accessible to the Java runtime, static means it belongs to the class rather than an object, and void means it does not return a value. String[] args allows command-line arguments to be passed into the program."
      ],
      [
        "    int total = 0;",
        "Declare an integer variable named total and initialize it to zero. The int keyword specifies that this variable stores a whole number. We declare it before the loop so its value can be updated and preserved across every iteration."
      ],
      [
        "    for (int i = 1; i <= 3; i++) {",
        "Start a traditional Java for loop. It contains three sections. First, int i = 1 declares the loop variable and gives it the starting value 1. Second, i <= 3 checks whether another iteration should run. Third, i++ increases i by one after each iteration. The loop processes 1, 2, and 3. When i becomes 4, the condition is false and the loop stops."
      ],
      [
        "        total += i;",
        "Add the current value of i to total. The += operator is shorthand for total = total + i. The total changes from 0 to 1, then 3, and finally 6. The variable keeps its previous value because it was declared outside the loop."
      ],
      [
        "    }",
        "Close the loop body. Java executes the update section, increases i by one, and checks the condition again. When i reaches 4, the condition becomes false and the loop ends."
      ],
      [
        "    System.out.println(total);",
        "Display the final value of total using System.out.println(). This instruction runs after all three iterations have completed. The sum of 1, 2, and 3 is 6, so the program prints 6."
      ],
      [
        "  }",
        "Close the main method. All instructions inside the program's entry point have finished executing."
      ],
      [
        "}",
        "Close the Main class. The Java program's class definition is now complete."
      ]
    ]
  },

  fix: {
    rust:
      "fn main() {\n    let mut total = 0;\n    for i in 1..=3 { total -= i; }\n    println!(\"{total}\");\n}",

    java:
      "class Main {\n  public static void main(String[] args) {\n    int total = 0;\n    for (int i = 1; i <= 3; i++) {\n        total -= i;\n    }\n    System.out.println(total);\n  }\n}",

    go:
      "package main\nimport \"fmt\"\nfunc main() {\n\ttotal := 0\n\tfor i := 1; i <= 3; i++ {\n\t\ttotal -= i\n\t}\n\tfmt.Println(total)\n}",

    python:
      "total = 0\nfor i in range(1, 4):\n    total -= i\nprint(total)"
  }
};

export const javaLoops = [
  {
    title: "for",
    lines: [
      ["class Main {", "Define a class named Main. Java organizes executable code inside classes. This class contains the main method, where the program starts."],
      ["  public static void main(String[] args) {", "Define the main method, which is the entry point of the Java program. The instructions inside this method execute when the program starts."],
      ["    int total = 0;", "Initialize total to zero. This variable stores the running sum of all sales. It must be outside the loop so previous values are preserved."],
      ["    for (int i = 1; i <= 3; i++) {", "Start a traditional for loop. The first section initializes i to 1. The second checks whether i is at most 3. The third increases i by one after each iteration. The loop therefore processes 1, 2, and 3, then stops when i becomes 4."],
      ["        total += i;", "Add the current value of i to total. The total changes from 0 to 1, then 3, and finally 6. This running total keeps the result of previous iterations."],
      ["    }", "Close the loop body. Java updates i and checks the condition again before starting another iteration."],
      ["    System.out.println(total);", "Print the final total after the loop has finished. The result is 6."],
      ["  }", "Close the main method."],
      ["}", "Close the Main class."]
    ]
  },
  {
    title: "Enhanced for",
    lines: [
      ["class Main {", "Define the Main class, which contains the program's entry point."],
      ["  public static void main(String[] args) {", "Define the main method. Java begins executing the program from this method."],
      ["    int total = 0;", "Initialize the running total to zero. We keep this variable outside the loop so every sale contributes to the same total."],
      ["    int[] sales = {1, 2, 3};", "Create an integer array named sales containing three values: 1, 2, and 3. An array stores multiple values of the same type in an ordered structure. We will process each value once."],
      ["    for (int amount : sales) {", "Start an enhanced for loop, also called a for-each loop. Instead of manually managing an index, Java takes one value from sales at a time and assigns it to amount. The variable receives 1, then 2, then 3. The loop stops automatically after every array element has been processed."],
      ["        total += amount;", "Add the current amount to total. Each iteration adds one array element to the running sum. The total changes from 0 to 1, then 3, and finally 6."],
      ["    }", "Close the loop body. Java automatically moves to the next array element until no elements remain."],
      ["    System.out.println(total);", "Display the final sum after all array elements have been processed. The output is 6."],
      ["  }", "Close the main method."],
      ["}", "Close the Main class."]
    ]
  },
  {
    title: "while",
    lines: [
      ["class Main {", "Define the Main class, which contains the program's entry point."],
      ["  public static void main(String[] args) {", "Define the main method. Program execution begins here."],
      ["    int total = 0;", "Initialize total to zero. This variable will store the sum of all three sales and must remain outside the loop."],
      ["    int i = 1;", "Create a loop variable named i and initialize it to 1. It represents the current day being processed. We need this variable to control how many times the loop runs."],
      ["    while (i <= 3) {", "Start a while loop. Java checks the condition before executing the body. As long as i is less than or equal to 3, another iteration runs. When i becomes 4, the condition becomes false and the loop stops."],
      ["        total += i;", "Add the current value of i to total. The sum changes from 0 to 1, then 3, and finally 6."],
      ["        i++;", "Increase i by one using the increment operator. This moves the program to the next day. Without this update, i would remain unchanged and the loop could continue forever."],
      ["    }", "Close the loop body. Java returns to the while condition and checks whether another iteration is needed."],
      ["    System.out.println(total);", "Display the final total after the loop finishes. The output is 6."],
      ["  }", "Close the main method."],
      ["}", "Close the Main class."]
    ]
  },
  {
    title: "do … while",
    lines: [
      ["class Main {", "Define the Main class, which contains the program's entry point."],
      ["  public static void main(String[] args) {", "Define the main method. Java starts executing the program from this method."],
      ["    int total = 0;", "Initialize total to zero. It stores the running sum and is declared before the loop so its value is preserved."],
      ["    int i = 1;", "Initialize the loop variable i to 1. It represents the current day being processed."],
      ["    do {", "Start a do-while loop. Unlike a regular while loop, a do-while loop executes its body before checking the condition. This guarantees that the body runs at least once."],
      ["        total += i;", "Add the current value of i to total. The total changes from 0 to 1, then 3, and finally 6 across the three iterations."],
      ["        i++;", "Increase i by one so the next iteration processes the next day. This update also helps the loop eventually reach its stopping condition."],
      ["    } while (i <= 3);", "Check the condition after the loop body executes. If i is still at most 3, another iteration begins. When i becomes 4, the condition is false and the loop ends. Notice the semicolon after the while condition, which is required in Java."],
      ["    System.out.println(total);", "Display the final sum after the loop finishes. The result is 6."],
      ["  }", "Close the main method."],
      ["}", "Close the Main class."]
    ]
  }
] satisfies { title: string; lines: [string, string][] }[];
