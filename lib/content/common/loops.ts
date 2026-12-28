
import type { Topic } from "../../content";

export const loops: Topic = {
  guides: {
    java: {
      category: "Control flow",
      tags: "Repetition,Counting,Totals,For,While",
      description: "A stall sold one item on day one, two on day two and three on day three. How can we add the sales without writing a new line for each day?",
      overview: "A loop runs the same steps several times. Here i counts the days and total remembers how many items have been sold so far.",
      rule: "Set the total before the loop. Change the day after each turn so the loop can finish.",
      use: "Use a loop when the same calculation applies once per day.",
      avoid: "A single known payment needs only one addition. Do not repeat it.",
      why: "A running total saves the earlier sales as each new day arrives.",
      how: "Start at day one. Add the day number to the total, then move to the next day. Stop when the day is above three.",
      mistakes: "Starting total at zero inside the loop erases earlier sales. Stopping before day three loses the last sale.",
      uses: "A step counter adds each walk to the daily total.",
    },
  },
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
    question: "The loop processes the numbers 1, 2, and 3. It starts with total = 0 and adds each number to total. What will the final total be after the loop finishes?",
    answer: "6"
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
        "A class groups code under one name. Main holds the steps that start this program."
      ],
      [
        "  public static void main(String[] args) {",
        "Java starts in main, a named set of steps. Public and static let Java run it directly, and void means it sends no value back. String[] args holds any words supplied at startup."
      ],
      [
        "    int total = 0;",
        "Start with no sales counted. Keep total outside the loop so each turn keeps the earlier sum."
      ],
      [
        "    for (int i = 1; i <= 3; i++) {",
        "Start the day number i at one. Repeat while i is at most three. The two plus signs add one after each turn."
      ],
      [
        "        total += i;",
        "Here the daily sale equals the day number. The sign += adds it to the total and saves the new sum."
      ],
      [
        "    }",
        "This closes one turn of the loop. Java checks whether another turn is needed."
      ],
      [
        "    System.out.println(total);",
        "The loop has finished. Print the sum from all three days."
      ],
      [
        "  }",
        "This closes main. All the starting steps have run."
      ],
      [
        "}",
        "This closes the Main class. The program needs no more steps."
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
      ["class Main {", "A class groups code under one name. Main holds the steps that start this program."],
      ["  public static void main(String[] args) {", "Java starts in main, a named set of steps. Public and static let Java run it directly, and void means it sends no value back. String[] args holds any words supplied at startup."],
      ["    int total = 0;", "Start with no sales counted. Keep total outside the loop so each turn keeps the earlier sum."],
      ["    for (int i = 1; i <= 3; i++) {", "Start the day number i at one. Repeat while i is at most three. The two plus signs add one after each turn."],
      ["        total += i;", "Here the daily sale equals the day number. The sign += adds it to the total and saves the new sum."],
      ["    }", "This closes one turn of the loop. Java checks whether another turn is needed."],
      ["    System.out.println(total);", "The loop has finished. Print the sum from all three days."],
      ["  }", "This closes main. All the starting steps have run."],
      ["}", "This closes the Main class. The program needs no more steps."]
    ]
  },
  {
    title: "Enhanced for",
    lines: [
      ["class Main {", "A class groups code under one name. Main holds the steps that start this program."],
      ["  public static void main(String[] args) {", "Java starts in main, a named set of steps. Public and static let Java run it directly, and void means it sends no value back. String[] args holds any words supplied at startup."],
      ["    int total = 0;", "Start with no sales counted. Keep total outside the loop so each turn keeps the earlier sum."],
      ["    int[] sales = {1, 2, 3};", "An array holds several values in order. These three whole numbers are the daily sales."],
      ["    for (int amount : sales) {", "Read the colon as ‘in’. Each turn takes the next amount in sales."],
      ["        total += amount;", "Add this sale to the running sum. The next turn will start with that new sum."],
      ["    }", "This closes one turn of the loop. Java checks whether another turn is needed."],
      ["    System.out.println(total);", "The loop has finished. Print the sum from all three days."],
      ["  }", "This closes main. All the starting steps have run."],
      ["}", "This closes the Main class. The program needs no more steps."]
    ]
  },
  {
    title: "while",
    lines: [
      ["class Main {", "A class groups code under one name. Main holds the steps that start this program."],
      ["  public static void main(String[] args) {", "Java starts in main, a named set of steps. Public and static let Java run it directly, and void means it sends no value back. String[] args holds any words supplied at startup."],
      ["    int total = 0;", "Start with no sales counted. Keep total outside the loop so each turn keeps the earlier sum."],
      ["    int i = 1;", "Start counting days at one. The name i keeps track of the current day."],
      ["    while (i <= 3) {", "While checks the rule before each turn. The sign <= means less than or equal to."],
      ["        total += i;", "Here the daily sale equals the day number. The sign += adds it to the total and saves the new sum."],
      ["        i++;", "Add one to the day number. Without this step the loop would keep visiting the same day."],
      ["    }", "This closes one turn of the loop. Java checks whether another turn is needed."],
      ["    System.out.println(total);", "The loop has finished. Print the sum from all three days."],
      ["  }", "This closes main. All the starting steps have run."],
      ["}", "This closes the Main class. The program needs no more steps."]
    ]
  },
  {
    title: "do … while",
    lines: [
      ["class Main {", "A class groups code under one name. Main holds the steps that start this program."],
      ["  public static void main(String[] args) {", "Java starts in main, a named set of steps. Public and static let Java run it directly, and void means it sends no value back. String[] args holds any words supplied at startup."],
      ["    int total = 0;", "Start with no sales counted. Keep total outside the loop so each turn keeps the earlier sum."],
      ["    int i = 1;", "Start counting days at one. The name i keeps track of the current day."],
      ["    do {", "Start the first turn immediately. Java checks whether to repeat only after the steps inside."],
      ["        total += i;", "Here the daily sale equals the day number. The sign += adds it to the total and saves the new sum."],
      ["        i++;", "Add one to the day number. Without this step the loop would keep visiting the same day."],
      ["    } while (i <= 3);", "Repeat if the next day is at most three. The semicolon ends this kind of loop."],
      ["    System.out.println(total);", "The loop has finished. Print the sum from all three days."],
      ["  }", "This closes main. All the starting steps have run."],
      ["}", "This closes the Main class. The program needs no more steps."]
    ]
  }
] satisfies { title: string; lines: [string, string][] }[];
