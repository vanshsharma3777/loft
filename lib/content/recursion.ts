import type { Topic } from "../content";

export const recursion: Topic = {
  guide: {
    "category": "Problem solving",
    "tags": "Functions,Base case,Call stack",
    "description": "Solve a problem by asking the same question about a smaller part.",
    "overview": "A function is a named set of steps. Recursion happens when those steps call the same function again.",
    "rule": "Each call must move closer to a stopping rule, called the base case.",
    "use": "The same task repeats inside itself, like opening folders.",
    "avoid": "A simple loop can walk through a flat list.",
    "why": "You have folders inside folders. How do you open all of them? Open one, repeat for every folder inside it, then go back when none remain.",
    "how": "A factorial multiplies a number by every whole number below it down to 1. To find the factorial of 3, ask for the factorial of 2. That call asks for 1. Now work back up, multiplying at each step.",
    "mistakes": "Calling the function with the same number never brings it closer to stopping. Check the stopping rule before making another call.",
    "uses": "File search tools look inside each folder they find. A menu can also contain smaller menus that follow the same rules."
  },
  "id": "recursion",
  "title": "Recursion",
  "realWorld": "Counting ways to arrange four books",
  "code": {
    "python": [
      ["def fact(n):", "Define a function, a named set of steps, called fact. It needs a number called n so it knows where to start. The first call gives n the value 4."],
      ["    if n <= 1: return 1", "Base case means the rule for stopping. If n is 1 or less, send back 1 so no smaller call is needed. At n equal to 1, the waiting call gets 1."],
      ["    return n * fact(n - 1)", "Ask fact to solve the same problem with one less. Multiply its answer by n to include this number too. As the calls finish, the answers grow from 1 to 2, then 6, then 24."],
      ["print(fact(4))", "Run fact with 4 and show the answer. This starts the first call and waits for all the smaller ones. The screen shows 24."]
    ],
    "go": [
      ["package main", "A package is a group of Go files. Calling this one main tells Go it can run as a program. No values are stored yet."],
      ["import \"fmt\"", "Bring in fmt, a set of tools for showing text and numbers. We need its Println tool later. Nothing appears on screen yet."],
      ["func fact(n int) int {", "Define fact, a named set of steps that takes a number called n. The word int means a whole number, both for n and for the answer. The first call gives n the value 4."],
      ["\tif n <= 1 { return 1 }", "Base case means the rule for stopping. If n is 1 or less, send back 1 so no smaller call is needed. At n equal to 1, the waiting call gets 1."],
      ["\treturn n * fact(n-1)", "Ask fact to solve the same problem with one less. Multiply its answer by n to include this number too. As the calls finish, the answers grow from 1 to 2, then 6, then 24."],
      [
        "}",
        ""
      ],
      ["func main() { fmt.Println(fact(4)) }", "Run fact with 4 and show the answer. This starts the first call and waits for all the smaller ones. The screen shows 24."]
    ],
    "rust": [
      ["fn fact(n: u64) -> u64 {", "Define fact with an input named n. The label u64 means a whole number from zero up, and the arrow shows the kind of answer we send back. The first call sets n to 4."],
      ["    if n <= 1 { return 1; }", "Base case means the rule for stopping. If n is 1 or less, send back 1 so no smaller call is needed. At n equal to 1, the waiting call gets 1."],
      ["    n * fact(n - 1)", "Ask fact for the answer with one less and multiply it by n. Rust sends back this last value because there is no semicolon. The answers grow from 1 to 2, then 6, then 24."],
      [
        "}",
        ""
      ],
      ["fn main() { println!(\"{}\", fact(4)); }", "Run fact with 4 and show the answer. This starts the first call and waits for all the smaller ones. The screen shows 24."]
    ],
    "java": [
      ["public class Main {", "A class groups related code under one name. Main holds the steps that start this program. No values change here."],
      ["  static int fact(int n) {", "Define fact, a named set of steps that takes a number called n. The word int means a whole number, both for n and for the answer. The first call gives n the value 4."],
      ["    if (n <= 1) return 1;", "Base case means the rule for stopping. If n is 1 or less, send back 1 so no smaller call is needed. At n equal to 1, the waiting call gets 1."],
      ["    return n * fact(n - 1);", "Ask fact to solve the same problem with one less. Multiply its answer by n to include this number too. As the calls finish, the answers grow from 1 to 2, then 6, then 24."],
      [
        "  }",
        ""
      ],
      ["  public static void main(String[] a) { System.out.println(fact(4)); }", "Run fact with 4 and show the answer. This starts the first call and waits for all the smaller ones. The screen shows 24."],
      [
        "}",
        ""
      ]
    ]
  },
  "bridge": "Same idea everywhere; Go, Rust and Java make you declare types.",
  "predict": {
    "question": "fact(4) prints?",
    "answer": "24"
  },
  "fix": {
    "python": "def fact(n):\n    return n * fact(n - 1)\nprint(fact(4))",
    "java": "public class Main {\n  static int fact(int n) {\n    if (n <= 1) return 1;\n    return n * fact(n);\n  }\n  public static void main(String[] a) { System.out.println(fact(4)); }\n}",
    "go": "package main\nimport \"fmt\"\nfunc fact(n int) int {\n\tif n <= 1 { return 1 }\n\treturn n * fact(n)\n}\nfunc main() { fmt.Println(fact(4)) }",
    "rust": "fn fact(n: u64) -> u64 {\n    if n <= 1 { return 1; }\n    n * fact(n)\n}\nfn main() { println!(\"{}\", fact(4)); }"
  },
  "expected": "24"
};
