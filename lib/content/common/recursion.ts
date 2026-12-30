import type { Topic } from "../../content";

export const recursion: Topic = {
  guides: {
    python: {
      category: "Basics",
      tags: "Calls,Base case",
      description: "Four runners need to line up. How many different orders can they choose?",
      overview: "Recursion means a function calls itself with a smaller problem. A base case is the simple answer that stops the calls.",
      rule: "Every call must move closer to the base case.",
      use: "Use recursion for smaller copies of one problem.",
      avoid: "Use a loop for a long count that needs no nested calls.",
      why: "Once you pick the first runner, the same question remains for the others.",
      how: "Multiply the choices for each place until only one runner remains.",
      mistakes: "Forgetting to reduce n keeps asking the same question.",
      uses: "A folder search can repeat the same steps inside each smaller folder.",
    },
    java: {
      category: "Problem solving",
      tags: "Functions,Base case,Recursive case,Call stack",
      description: "Four different books go on a shelf. How many ways can you arrange them?",
      overview: "There are four choices for the first place. For each choice, the three books left form a smaller version of the same problem. Recursion means a method calls itself on that smaller problem.",
      rule: "Give the method a stopping rule, called a base case. Each call must move closer to that rule.",
      use: "Use recursion when the same question appears inside itself, such as counting arrangements of the remaining books.",
      avoid: "For a simple running total, a loop often takes less work to follow.",
      why: "The number of arrangements is a factorial. For four books, multiply four by three by two by one. The fact method does that for you.",
      how: "Start with four books. Each call asks for the answer with one fewer book. One book has one arrangement. Multiply the answers as the calls finish.",
      mistakes: "Calling fact with the same number leaves the question unchanged. Without a stopping rule the program eventually runs out of space for calls.",
      uses: "A file search can repeat the same steps for every folder it finds.",
    },
  },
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
    "The idea of recursion is the same in Python, Go, C++, Rust, and Java: a function calls itself with a smaller input until it reaches a base case. The syntax differs slightly. Python does not require explicit type declarations for function parameters or return values. Go and Java declare parameter and return types in the function or method signature. Rust also declares types and uses an arrow to specify the return type. In Rust, the final expression can be returned without writing the return keyword or a semicolon.",

  predict: {
    question: "The program calls fact(4). Each recursive call reduces n by one until n reaches 1, where the function returns 1. What value will the program print?",
    answer: "24"
  },

  expected: "24",

  code: {
    python: [
      ["def fact(n):","Define a function for counting possible orders. This count is called a factorial."],
      ["    if n <= 1: return 1","Base case means stop here. Zero or one runner has just one possible order."],
      ["    return n * fact(n - 1)","Choose one of n runners to stand first. Multiply by the possible orders of the remaining runners."],
      ["print(fact(4))","Start with four runners. Print the count once all smaller calls have returned."],
    ],

    java: [
      [
        "public class Main {",
        "A class groups code under one name. Main holds the steps that start this program."
      ],
      [
        "  static int fact(int n) {",
        "The method fact takes a whole number n. It sends back the product of the whole numbers from one to n."
      ],
      [
        "    if (n <= 1) return 1;",
        "The sign <= means at most. If n is one or less, send back one and stop making calls."
      ],
      [
        "    return n * fact(n - 1);",
        "Ask fact for the answer with one less than n. Multiply that answer by n and send it back."
      ],
      [
        "  }",
        "This ends fact. Each waiting call can finish once it gets the smaller answer."
      ],
      [
        "  public static void main(String[] a) { System.out.println(fact(4)); }",
        "Java starts in main and asks for fact with four. The print command waits until the answer comes back and shows it."
      ],
      [
        "}",
        "This closes the Main class. The program needs no more steps."
      ]
    ]
  },

  fix: {
    python:
      "def fact(n):\n    if n <= 1:\n        return 1\n    return n * fact(n)\nprint(fact(4))",

    java:
      "public class Main {\n  static int fact(int n) {\n    if (n <= 1) return 1;\n    return n * fact(n);\n  }\n  public static void main(String[] a) { System.out.println(fact(4)); }\n}",
  }
};

export const goRecursion: Topic = {
  guide: {
    category: "Basics",
    tags: "Recursion,Go",
    description: "Four runners line up. How many different orders can they choose?",
    overview: "Recursion means a function calls itself on a smaller problem. A base case gives the answer that stops those calls.",
    rule: "Every call must get closer to a stopping point.",
    use: "Count orders by choosing one runner at a time.",
    avoid: "Use a loop for a long simple count.",
    why: "After one choice the same question remains for fewer runners.",
    how: "Multiply the choices for each spot until only one order remains.",
    mistakes: "Calling fact with the same number never gets closer to stopping.",
    uses: "A folder search can visit folders inside other folders.",
  },
  id: "recursion",
  title: "Recursion",
  realWorld: "Four runners line up. How many different orders can they choose?",
  idea: "Every call must get closer to a stopping point.",
  bridge: "Python and Go both allow a function to call itself. Go states the number type at the start.",
  predict: { question: "How many orders are there?", answer: "24" },
  expected: "24",
  code: {
    go: [
      ["package main", "A package groups Go code. The name main marks a program you can run."],
      ["import \"fmt\"", "Import makes another package available. The fmt package has tools for printing."],
      ["func fact(n int) int {", "Define a function for counting orders. This count is called a factorial."],
      ["\tif n <= 1 { return 1 }", "Base case means stop here. Zero or one runner has just one order."],
      ["\treturn n * fact(n-1)", "Choose one of n runners first. Multiply by the number of orders for the others."],
      ["}", "End the function. Each call sends its answer back to the previous one."],
      ["func main() {", "The word func defines a function, a named group of steps. Go starts in main and the brace opens its steps."],
      ["\tfmt.Println(fact(4))", "Start with four runners. Print the count once all calls return."],
      ["}", "Close the main function. The program ends when main returns."],
    ],
  },
  fix: { go: "package main\nimport \"fmt\"\n\nfunc bricks(rows int) int {\n    if rows == 0 { return 1 }\n    return rows + bricks(rows - 1)\n}\n\nfunc main() {\n    fmt.Println(bricks(4))\n}" },
};

export const rustRecursion: Topic = {
  id: "recursion",
  title: "Recursion",
  guide: {
    category: "Basics",
    tags: "Recursion,Rust",
    description: "Four runners line up. How many different orders can they choose?",
    overview: "Recursion means a function calls itself with a smaller problem. The base case is the simple answer that stops the calls.",
    rule: "Move closer to the base case every time.",
    use: "Once you choose a runner, the same question remains for the others.",
    avoid: "Multiply the choices for each place until one order remains.",
    why: "Keeping n unchanged prevents the calls from stopping.",
    how: "A folder search can repeat the same steps in each smaller folder.",
    mistakes: "Use recursion for smaller versions of the same task.",
    uses: "Use a loop for long simple counts.",
  },
  realWorld: "Four runners line up. How many different orders can they choose?",
  idea: "Move closer to the base case every time.",
  bridge: "Rust states the input and output types. The smaller call works like a Python function calling itself.",
  predict: {"question":"How many orders can four runners choose?","answer":"24"},
  expected: "24",
  code: {
    rust: [
      ["fn fact(n: u64) -> u64 {", "Define a function for counting orders, a count called a factorial. The type u64 holds whole numbers from zero up to a fixed limit."],
      ["    if n <= 1 { return 1; }", "Base case means stop here. Zero or one runner has just one order."],
      ["    n * fact(n - 1)", "Choose one of n runners first. Multiply by the orders of the remaining runners."],
      ["}", "End the function. Each call returns to the one before it."],
      ["fn main() {", "Rust starts in the function named main. The opening brace begins its steps."],
      ["    println!(\"{}\", fact(4));", "Start with four runners. Show the answer once the smaller calls return."],
      ["}", "Close the main function. The program ends here."],
    ],
  },
  fix: { rust: "fn bricks(rows: i32) -> i32 {\n    if rows == 0 { return 1; }\n    rows + bricks(rows - 1)\n}\n\nfn main() {\n    println!(\"{}\", bricks(4));\n}" },
};
