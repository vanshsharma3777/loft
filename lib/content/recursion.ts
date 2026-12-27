import type { Topic } from "../content";

export const recursion: Topic = {
  guide: {
    category: "Problem solving",
    tags: "Functions,Base case,Recursive case,Call stack",

    description:
      "Learn how to solve problems by making a function call itself with a smaller or simpler version of the same problem. Recursion helps break complicated problems into smaller steps that follow the same rules. Every recursive solution needs a stopping condition, called a base case, to prevent the function from calling itself forever.",

    overview:
      "Imagine opening a folder on your computer. Inside it, you might find files and other folders. Those folders can contain even more folders. If you want to find every file, you need to open each folder and repeat the same process for the folders inside it. This is similar to recursion in programming. Recursion happens when a function calls itself to solve a smaller version of the original problem. Each call works on a smaller input until it reaches a condition where no more recursive calls are needed. That condition is called the base case. Once the base case is reached, the function starts returning results to the earlier calls. These calls are managed using a structure called the call stack. Recursion allows us to solve certain problems by describing how a problem can be broken into smaller versions of itself.",

    rule:
      "Every recursive function needs two important parts: a base case and a recursive case. The base case defines when the function should stop calling itself and return a result directly. The recursive case calls the same function again, usually with a smaller or simpler input. Each recursive call must make progress toward the base case. For example, a factorial function can calculate the factorial of n by multiplying n by the factorial of n - 1. Eventually, the input reaches 1, where the function returns 1 without making another recursive call. Without a reachable base case, the function may continue calling itself until the program runs out of available call-stack space.",

    use:
      "Use recursion when a problem can naturally be divided into smaller versions of itself. Folder traversal is a common example because each folder can contain more folders that need the same processing. Tree traversal uses recursion to visit nodes and their children. Searching through nested structures, generating combinations, and solving problems such as factorial and Fibonacci are also common recursive applications. Recursion is especially useful when the structure of the problem is naturally recursive, such as trees, nested folders, and divide-and-conquer algorithms.",

    avoid:
      "Do not use recursion automatically whenever a task involves repetition. A simple loop is often easier to understand when you only need to count numbers or process a flat list. Recursion also creates additional function calls, which use call-stack memory. Very deep recursion can cause a stack overflow or recursion-depth error. If a problem can be solved clearly with a loop, especially when the number of repetitions is large, an iterative solution may be more appropriate. Choose recursion when it makes the problem easier to express and understand, not simply because a function can call itself.",

    why:
      "Consider arranging four different books on a shelf. You have four choices for the first position. After choosing one book, three books remain for the second position. Then two remain for the third position, and finally one remains for the last position. The total number of arrangements is 4 × 3 × 2 × 1 = 24. This multiplication pattern is called a factorial. Instead of writing separate multiplication steps for every number, we can define the problem recursively: the factorial of a number is that number multiplied by the factorial of the number immediately below it. For example, fact(4) becomes 4 × fact(3), and fact(3) becomes 3 × fact(2). The process continues until fact(1) returns 1. This gives the earlier calls the values they need to calculate the final answer.",

    how:
      "Start by defining a function called fact that accepts a number n. First, write the base case: if n is less than or equal to 1, return 1. This is the stopping rule for our example, which assumes a non-negative input. Next, write the recursive case: return n multiplied by fact(n - 1). This calls the same function with a smaller number. When we call fact(4), the function first waits for fact(3). That call waits for fact(2), which waits for fact(1). At fact(1), the base case returns 1. The waiting calls can now finish: fact(2) returns 2, fact(3) returns 6, and fact(4) returns 24. This process of waiting for smaller calls and then returning results is how recursion works.",

    mistakes:
      "A common beginner mistake is forgetting the base case. Without it, the function has no stopping rule and keeps calling itself until the program runs out of call-stack space. Another mistake is calling the function with the same input every time. For example, fact(n) inside fact(n) does not make the problem smaller, so the base case is never reached for an input greater than 1. Beginners also sometimes misunderstand the order of execution. A recursive function does not immediately finish all its work when it calls itself. The current call waits for the smaller call to return before completing its own calculation. Finally, remember that factorial is defined for non-negative integers. Our example uses n <= 1 as its base case for simplicity, but it should only be used with non-negative inputs.",

    uses:
      "Recursion is used in many areas of software development. File search tools use it to explore folders and their nested subfolders. Tree-based data structures use recursion to visit nodes and their children. Compilers and interpreters use recursive techniques when processing nested expressions and syntax structures. Search algorithms such as binary search can use recursion to work on smaller portions of data. Recursion is also used in divide-and-conquer algorithms, backtracking problems, and mathematical calculations such as factorials."
  },

  id: "recursion",
  title: "Recursion",

  realWorld:
    "You have four different books and want to arrange them on a shelf. There are four choices for the first position, three remaining choices for the second, two for the third, and one for the last. The total is 4 × 3 × 2 × 1 = 24 arrangements. A factorial function calculates this kind of result by repeatedly solving the same problem with a smaller number.",

  idea:
    "Recursion happens when a function calls itself to solve a smaller version of the same problem. A recursive function needs a base case, which tells it when to stop, and a recursive case, which makes another call with a smaller input. For example, fact(4) calls fact(3), which calls fact(2), which calls fact(1). When fact(1) returns 1, the earlier calls finish their calculations and return their results. The call stack keeps track of these unfinished function calls. Each call waits for the function it called to return before it can complete its own work.",

  bridge:
    "The idea of recursion is the same in Python, Go, Rust, and Java: a function calls itself with a smaller input until it reaches a base case. The syntax differs slightly. Python does not require explicit type declarations for function parameters or return values. Go and Java declare parameter and return types in the function or method signature. Rust also declares types and uses an arrow to specify the return type. In Rust, the final expression can be returned without writing the return keyword or a semicolon.",

  predict: {
    question:
      "The program calls fact(4). Each recursive call reduces n by one until n reaches 1, where the function returns 1. What value will the program print?",

    answer:
      "24. The calls go from fact(4) to fact(3), then fact(2), and finally fact(1). The base case returns 1. The waiting calls then calculate 2 × 1 = 2, 3 × 2 = 6, and 4 × 6 = 24."
  },

  expected: "24",

  code: {
    python: [
      [
        "def fact(n):",
        "Define a function named fact that accepts one parameter called n. A parameter is an input that a function receives when it is called. We will use n to represent the number whose factorial we want to calculate. When we call fact(4), n receives the value 4."
      ],
      [
        "    if n <= 1: return 1",
        "This is the base case, the stopping condition of our recursive function. It checks whether n is less than or equal to 1. If the condition is true, the function immediately returns 1 without making another recursive call. This prevents the recursion from continuing forever. In our example, this condition is reached when n becomes 1."
      ],
      [
        "    return n * fact(n - 1)",
        "This is the recursive case. The function calls itself using n - 1, which makes the problem smaller with every call. It then multiplies n by the result returned from that smaller call. For example, fact(4) waits for fact(3), and fact(3) waits for fact(2). Once the base case returns 1, the waiting calls calculate their results: 2, then 6, and finally 24."
      ],
      [
        "print(fact(4))",
        "Call the fact function with the value 4 and pass its returned result to print(). This starts the recursive process. The function makes smaller calls until it reaches the base case, then calculates the final result while returning through the earlier calls. The screen displays 24."
      ]
    ],

    go: [
      [
        "package main",
        "Every executable Go program belongs to a package. The package name main tells Go that this package contains an executable program. It identifies the package that can be run as a standalone application."
      ],
      [
        'import "fmt"',
        "Import the fmt package, which provides functions for displaying formatted output. We need this package because we will use fmt.Println() to display the factorial result."
      ],
      [
        "func fact(n int) int {",
        "Define a function named fact. It accepts an integer parameter called n and returns an integer. The first int describes the type of the input, while the second int describes the type of the returned result. When we call fact(4), the parameter n receives the value 4."
      ],
      [
        "\tif n <= 1 { return 1 }",
        "This is the base case, which defines when recursion should stop. The condition checks whether n is less than or equal to 1. If it is, the function immediately returns 1 instead of making another recursive call. This prevents the function from continuing indefinitely. For our example, the base case is reached when n becomes 1."
      ],
      [
        "\treturn n * fact(n-1)",
        "This is the recursive case. The function calls itself with n-1, making the input smaller by one. It waits for that smaller call to return and multiplies its result by the current value of n. The calls continue from 4 to 3, then 2, and finally 1. As they return, the results become 2, 6, and 24."
      ],
      [
        "}",
        "Close the fact function. Its base case and recursive calculation are now complete. Each call returns an integer to the function that called it."
      ],
      [
        "func main() { fmt.Println(fact(4)) }",
        "Define the main function, which is where the Go program starts executing. Inside it, call fact(4) and pass the returned result to fmt.Println(). This begins the recursive process and displays the final result. The output is 24."
      ]
    ],

    rust: [
      [
        "fn fact(n: u64) -> u64 {",
        "Define a function named fact that accepts a parameter called n. The u64 type represents an unsigned 64-bit integer, which stores non-negative whole numbers. The arrow followed by u64 declares the type of value the function returns. When we call fact(4), n receives the value 4."
      ],
      [
        "    if n <= 1 { return 1; }",
        "This is the base case, which defines when the recursive calls should stop. It checks whether n is less than or equal to 1. If the condition is true, the function returns 1 immediately. No smaller recursive call is needed. In our example, this happens when n becomes 1."
      ],
      [
        "    n * fact(n - 1)",
        "This is the recursive case. The function calls itself with n - 1, reducing the input by one. It waits for the smaller call to return and multiplies that result by n. Rust allows the final expression of a function to act as its return value when there is no semicolon. The results eventually become 2, then 6, and finally 24."
      ],
      [
        "}",
        "Close the fact function. The function now has a stopping condition and a recursive calculation. Each call returns its calculated result to the previous call."
      ],
      [
        'fn main() { println!("{}", fact(4)); }',
        "Define the main function, where the Rust program begins executing. Call fact(4) and pass its returned value to the println! macro. The curly braces inside the format string are placeholders for the result. The final output is 24."
      ]
    ],

    java: [
      [
        "public class Main {",
        "Define a public class named Main. Java organizes executable code inside classes. This class contains the factorial method and the main method that starts the program. The opening curly brace begins the class body."
      ],
      [
        "  static int fact(int n) {",
        "Define a method named fact that accepts an integer parameter called n and returns an integer. The static keyword allows the method to be called directly from the class without creating a Main object. The first int specifies the return type, while the int before n specifies the parameter type. When we call fact(4), n receives the value 4."
      ],
      [
        "    if (n <= 1) return 1;",
        "This is the base case, which defines when recursion should stop. The condition checks whether n is less than or equal to 1. If it is, the method immediately returns 1 and does not make another recursive call. In our example, this happens when n reaches 1."
      ],
      [
        "    return n * fact(n - 1);",
        "This is the recursive case. The method calls itself with n-1, which makes the problem smaller. It waits for the smaller call to return and multiplies that result by the current value of n. The calls continue from 4 to 3, then 2, and finally 1. As the calls return, the results become 2, 6, and 24."
      ],
      [
        "  }",
        "Close the fact method. The method now contains both the stopping condition and the recursive calculation."
      ],
      [
        "  public static void main(String[] a) { System.out.println(fact(4)); }",
        "Define the main method, which is the entry point of the Java program. The public keyword makes it accessible to the Java runtime, static allows it to run without creating a Main object, and void means it does not return a value. Inside the method, fact(4) starts the recursive calculation, and System.out.println() displays the returned result. The output is 24."
      ],
      [
        "}",
        "Close the Main class. The Java program's class definition is now complete."
      ]
    ]
  },

  fix: {
    python:
      "def fact(n):\n    if n <= 1:\n        return 1\n    return n * fact(n)\nprint(fact(4))",

    java:
      "public class Main {\n  static int fact(int n) {\n    if (n <= 1) return 1;\n    return n * fact(n);\n  }\n  public static void main(String[] a) { System.out.println(fact(4)); }\n}",

    go:
      'package main\nimport "fmt"\nfunc fact(n int) int {\n\tif n <= 1 { return 1 }\n\treturn n * fact(n)\n}\nfunc main() { fmt.Println(fact(4)) }',

    rust:
      'fn fact(n: u64) -> u64 {\n    if n <= 1 { return 1; }\n    n * fact(n)\n}\nfn main() { println!("{}", fact(4)); }'
  }
};
