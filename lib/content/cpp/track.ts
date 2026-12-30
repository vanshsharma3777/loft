import type { Topic } from "../../content";
import { cppOop } from "./oop";
import { cppConstructors } from "./constructors";
import { cppEncapsulation } from "./encapsulation";
import { cppInheritance } from "./inheritance";
import { cppMethodOverloading } from "./method-overloading";
import { cppMethodOverriding } from "./method-overriding";
import { cppPolymorphism } from "./polymorphism";
import { cppAbstraction } from "./abstraction";
import { cppTemplates } from "./templates";
import { cppExceptions } from "./exceptions";
import { cppLambdas } from "./lambdas";
import { cppSmartPointers } from "./smart-pointers";
import { cppThreads } from "./threads";
import { cppReferences } from "./references";
import { cppPointers } from "./pointers";
import { cppMemory } from "./memory";
import { cppListsAndDictionaries } from "./lists-and-dictionaries";
import { cppSets } from "./sets";
import { cppIterators } from "./iterators";
import { cppAlgorithms } from "./algorithms";

export const cppTrack: Topic[] = [
 {
  "id": "variables",
  "title": "Variables",
  "guide": {
   "category": "Basics",
   "tags": "Values,Types,C++",
   "description": "Give a value a name and use it again.",
   "overview": "A variable is a named box for a value. In C++ you write the type before the name.",
   "rule": "Declare a variable with its type before you use it.",
   "use": "When a value is needed more than once or can change.",
   "avoid": "Do not make a variable for a value that adds no meaning.",
   "why": "A shop needs to remember a price and a quantity before it can find the total.",
   "how": "int makes a whole-number box. The = sign puts a value in it. std::cout prints.",
   "mistakes": "Using a name before declaring it does not compile.",
   "uses": "Prices, scores, ages and counters."
  },
  "realWorld": "Working out the total for two tickets.",
  "idea": "A name holds a value of one type.",
  "bridge": "Python guesses the type for you. C++ asks you to write it, and it cannot change later.",
  "predict": {
   "question": "What is printed?",
   "answer": "80"
  },
  "expected": "80",
  "code": {
   "cpp": [
    [
     "#include <iostream>",
     "This brings in the tools for input and output. We need it to print."
    ],
    [
     "int main() {",
     "Every C++ program starts running at main. The braces hold its steps."
    ],
    [
     "    int price = 40;",
     "int means a whole number. price now holds 40."
    ],
    [
     "    int qty = 2;",
     "This makes a second whole number. qty holds 2."
    ],
    [
     "    std::cout << price * qty << \"\\n\";",
     "Multiply 40 by 2 and print 80. The \\n starts a new line."
    ],
    [
     "}",
     "This brace ends main. The program finishes here."
    ]
   ]
  },
  "fix": {
   "cpp": "#include <iostream>\nint main() {\n    int cost = 15;\n    std::cout << cost * count << \"\\n\";\n}"
  }
 },
 {
  "id": "strings",
  "title": "Strings",
  "guide": {
   "category": "Basics",
   "tags": "Strings,C++",
   "description": "A name badge joins two words.",
   "overview": "std::string holds text. The + sign joins strings.",
   "rule": "Include <string> when you use std::string.",
   "use": "Names, messages and file paths.",
   "avoid": "Do not add it where simpler code is clearer.",
   "why": "A name badge joins two words. std::string holds text. The + sign joins strings.",
   "how": "std::string holds text. The + sign joins strings. Include <string> when you use std::string.",
   "mistakes": "Single quotes hold one character, not text.",
   "uses": "Names, messages and file paths."
  },
  "realWorld": "A name badge joins two words.",
  "idea": "Include <string> when you use std::string.",
  "bridge": "A C++ string can change in place, unlike a Python string.",
  "predict": {
   "question": "What is printed?",
   "answer": "Hi Mira"
  },
  "expected": "Hi Mira",
  "code": {
   "cpp": [
    [
     "#include <iostream>",
     "This brings in the input and output tools. std::cout needs them."
    ],
    [
     "#include <string>",
     "This gives us std::string. It is the usual type for text."
    ],
    [
     "int main() {",
     "The program starts running here. The braces hold its steps."
    ],
    [
     "    std::string name = \"Mira\";",
     "name holds text. Double quotes mark where it starts and ends."
    ],
    [
     "    std::string badge = \"Hi \" + name;",
     "Join the greeting and the name. badge is a new string."
    ],
    [
     "    std::cout << badge << \"\\n\";",
     "Print the badge. It shows Hi Mira."
    ],
    [
     "}",
     "This brace closes the block above. The program moves on."
    ]
   ]
  },
  "fix": {
   "cpp": "#include <iostream>\n#include <string>\nint main() {\n    std::string word = 'Hello';\n    std::cout << word << \" Sam\\n\";\n}"
  }
 },
 {
  "id": "conditions",
  "title": "Conditions",
  "guide": {
   "category": "Basics",
   "tags": "Conditions,C++",
   "description": "A shop gives free delivery for large orders.",
   "overview": "if checks a true or false question. else runs when it is false.",
   "rule": "Put the question in round brackets.",
   "use": "Access checks, discounts and limits.",
   "avoid": "Do not add it where simpler code is clearer.",
   "why": "A shop gives free delivery for large orders. if checks a true or false question. else runs when it is false.",
   "how": "if checks a true or false question. else runs when it is false. Put the question in round brackets.",
   "mistakes": "A single = stores a value. Use == to compare.",
   "uses": "Access checks, discounts and limits."
  },
  "realWorld": "A shop gives free delivery for large orders.",
  "idea": "Put the question in round brackets.",
  "bridge": "C++ uses braces where Python uses indentation.",
  "predict": {
   "question": "What is printed?",
   "answer": "Free"
  },
  "expected": "Free",
  "code": {
   "cpp": [
    [
     "#include <iostream>",
     "This brings in the input and output tools. std::cout needs them."
    ],
    [
     "int main() {",
     "The program starts running here. The braces hold its steps."
    ],
    [
     "    int total = 50;",
     "total holds the order price."
    ],
    [
     "    if (total >= 50) {",
     "Ask whether total is at least 50. Here it is true."
    ],
    [
     "        std::cout << \"Free\\n\";",
     "This runs when the answer is true."
    ],
    [
     "    } else {",
     "else is the other path."
    ],
    [
     "        std::cout << \"Paid\\n\";",
     "This is skipped because the condition was true."
    ],
    [
     "    }",
     "This ends the choice. Only one path ran."
    ],
    [
     "}",
     "This brace closes the block above. The program moves on."
    ]
   ]
  },
  "fix": {
   "cpp": "#include <iostream>\nint main() {\n    bool open = false;\n    if (open = true) std::cout << \"Open\\n\";\n    else std::cout << \"Closed\\n\";\n}"
  }
 },
 {
  "id": "switch",
  "title": "Switch",
  "guide": {
   "category": "Basics",
   "tags": "Switch,C++",
   "description": "A menu number picks one drink.",
   "overview": "switch jumps to the case that matches a whole number or character.",
   "rule": "End a case with break.",
   "use": "Menus, states and commands.",
   "avoid": "Do not add it where simpler code is clearer.",
   "why": "A menu number picks one drink. switch jumps to the case that matches a whole number or character.",
   "how": "switch jumps to the case that matches a whole number or character. End a case with break.",
   "mistakes": "Without break, the next case also runs.",
   "uses": "Menus, states and commands."
  },
  "realWorld": "A menu number picks one drink.",
  "idea": "End a case with break.",
  "bridge": "It is like match in Python, but it needs break.",
  "predict": {
   "question": "What is printed?",
   "answer": "Tea"
  },
  "expected": "Tea",
  "code": {
   "cpp": [
    [
     "#include <iostream>",
     "This brings in the input and output tools. std::cout needs them."
    ],
    [
     "int main() {",
     "The program starts running here. The braces hold its steps."
    ],
    [
     "    int choice = 2;",
     "The customer picked number 2."
    ],
    [
     "    switch (choice) {",
     "Look for a case that matches choice."
    ],
    [
     "        case 1: std::cout << \"Coffee\\n\"; break;",
     "This case is for 1. It is skipped."
    ],
    [
     "        case 2: std::cout << \"Tea\\n\"; break;",
     "2 matches. Print Tea, then leave the switch."
    ],
    [
     "        default: std::cout << \"Water\\n\";",
     "default runs only when no case matches."
    ],
    [
     "    }",
     "This ends the switch."
    ],
    [
     "}",
     "This brace closes the block above. The program moves on."
    ]
   ]
  },
  "fix": {
   "cpp": "#include <iostream>\nint main() {\n    int light = 1;\n    switch (light) {\n        case 1: std::cout << \"Go\\n\";\n        case 2: std::cout << \"Stop\\n\";\n    }\n}"
  }
 },
 {
  "id": "loops",
  "title": "Loops",
  "guide": {
   "category": "Basics",
   "tags": "Loops,C++",
   "description": "A shop adds three daily sales.",
   "overview": "A for loop has a start, a condition and a step.",
   "rule": "Use <= when the last number must be included.",
   "use": "Totals, lists and repeated jobs.",
   "avoid": "Do not add it where simpler code is clearer.",
   "why": "A shop adds three daily sales. A for loop has a start, a condition and a step.",
   "how": "A for loop has a start, a condition and a step. Use <= when the last number must be included.",
   "mistakes": "Using < leaves out the last number.",
   "uses": "Totals, lists and repeated jobs."
  },
  "realWorld": "A shop adds three daily sales.",
  "idea": "Use <= when the last number must be included.",
  "bridge": "C++ writes the three parts of a loop in one line.",
  "predict": {
   "question": "What is printed?",
   "answer": "6"
  },
  "expected": "6",
  "code": {
   "cpp": [
    [
     "#include <iostream>",
     "This brings in the input and output tools. std::cout needs them."
    ],
    [
     "int main() {",
     "The program starts running here. The braces hold its steps."
    ],
    [
     "    int total = 0;",
     "total keeps the running sum. It starts at zero."
    ],
    [
     "    for (int i = 1; i <= 3; i++) {",
     "Start i at 1 and repeat while it is at most 3. i++ adds one."
    ],
    [
     "        total += i;",
     "Add i to total. It becomes 1, then 3, then 6."
    ],
    [
     "    }",
     "Go back to the top for the next turn."
    ],
    [
     "    std::cout << total << \"\\n\";",
     "Print the total after the loop ends."
    ],
    [
     "}",
     "This brace closes the block above. The program moves on."
    ]
   ]
  },
  "fix": {
   "cpp": "#include <iostream>\nint main() {\n    int total = 0;\n    for (int i = 1; i < 4; i++) total += i;\n    std::cout << total << \"\\n\";\n}"
  }
 },
 {
  "id": "arrays",
  "title": "Arrays",
  "guide": {
   "category": "Basics",
   "tags": "Arrays,C++",
   "description": "A week of temperatures sits in a row.",
   "overview": "An array holds a fixed number of values of one type. Counting starts at 0.",
   "rule": "The last index is the size minus 1.",
   "use": "Fixed rows of scores or readings.",
   "avoid": "Do not add it where simpler code is clearer.",
   "why": "A week of temperatures sits in a row. An array holds a fixed number of values of one type. Counting starts at 0.",
   "how": "An array holds a fixed number of values of one type. Counting starts at 0. The last index is the size minus 1.",
   "mistakes": "C++ does not stop you reading past the end. The result is unreliable.",
   "uses": "Fixed rows of scores or readings."
  },
  "realWorld": "A week of temperatures sits in a row.",
  "idea": "The last index is the size minus 1.",
  "bridge": "Unlike a Python list, this array cannot grow.",
  "predict": {
   "question": "What is printed?",
   "answer": "23"
  },
  "expected": "23",
  "code": {
   "cpp": [
    [
     "#include <iostream>",
     "This brings in the input and output tools. std::cout needs them."
    ],
    [
     "int main() {",
     "The program starts running here. The braces hold its steps."
    ],
    [
     "    int temps[3] = {18, 21, 23};",
     "Make three boxes with index 0, 1 and 2."
    ],
    [
     "    int last = temps[2];",
     "Read index 2, which is the third box."
    ],
    [
     "    std::cout << last << \"\\n\";",
     "Print 23."
    ],
    [
     "}",
     "This brace closes the block above. The program moves on."
    ]
   ]
  },
  "fix": {
   "cpp": "#include <iostream>\nint main() {\n    int scores[3] = {7, 8, 9};\n    std::cout << scores[0] << \"\\n\";\n}"
  }
 },
 {
  "id": "functions",
  "title": "Functions",
  "guide": {
   "category": "Basics",
   "tags": "Functions,C++",
   "description": "A cafe uses one rule to price every order.",
   "overview": "A function takes inputs, does a job and can return a result.",
   "rule": "Write the result type before the name.",
   "use": "Reusing calculations and naming steps.",
   "avoid": "Do not add it where simpler code is clearer.",
   "why": "A cafe uses one rule to price every order. A function takes inputs, does a job and can return a result.",
   "how": "A function takes inputs, does a job and can return a result. Write the result type before the name.",
   "mistakes": "Forgetting return gives an unreliable result.",
   "uses": "Reusing calculations and naming steps."
  },
  "realWorld": "A cafe uses one rule to price every order.",
  "idea": "Write the result type before the name.",
  "bridge": "C++ states the types of inputs and of the result.",
  "predict": {
   "question": "What is printed?",
   "answer": "30"
  },
  "expected": "30",
  "code": {
   "cpp": [
    [
     "#include <iostream>",
     "This brings in the input and output tools. std::cout needs them."
    ],
    [
     "int add(int a, int b) {",
     "add takes two whole numbers and returns a whole number."
    ],
    [
     "    return a + b;",
     "Send the sum back to the caller."
    ],
    [
     "}",
     "This ends the function."
    ],
    [
     "int main() {",
     "The program starts running here. The braces hold its steps."
    ],
    [
     "    std::cout << add(10, 20) << \"\\n\";",
     "Call add with 10 and 20. Print the returned 30."
    ],
    [
     "}",
     "This brace closes the block above. The program moves on."
    ]
   ]
  },
  "fix": {
   "cpp": "#include <iostream>\nint twice(int n) {\n    return n + 2;\n}\nint main() { std::cout << twice(4) << \"\\n\"; }"
  }
 },
 {
  "id": "recursion",
  "title": "Recursion",
  "guide": {
   "category": "Basics",
   "tags": "Recursion,C++",
   "description": "Folders can hold more folders.",
   "overview": "A recursive function calls itself with a smaller problem.",
   "rule": "Every recursion needs a stop rule, called a base case.",
   "use": "Trees, folders and nested data.",
   "avoid": "Do not add it where simpler code is clearer.",
   "why": "Folders can hold more folders. A recursive function calls itself with a smaller problem.",
   "how": "A recursive function calls itself with a smaller problem. Every recursion needs a stop rule, called a base case.",
   "mistakes": "Without a base case the program crashes.",
   "uses": "Trees, folders and nested data."
  },
  "realWorld": "Folders can hold more folders.",
  "idea": "Every recursion needs a stop rule, called a base case.",
  "bridge": "The idea is the same as in other languages.",
  "predict": {
   "question": "What is printed?",
   "answer": "24"
  },
  "expected": "24",
  "code": {
   "cpp": [
    [
     "#include <iostream>",
     "This brings in the input and output tools. std::cout needs them."
    ],
    [
     "int fact(int n) {",
     "fact takes a number and returns a number."
    ],
    [
     "    if (n <= 1) return 1;",
     "Base case. Stop here when n is 1 or less."
    ],
    [
     "    return n * fact(n - 1);",
     "Call fact with a smaller number, then multiply."
    ],
    [
     "}",
     "This ends the function."
    ],
    [
     "int main() {",
     "The program starts here."
    ],
    [
     "    std::cout << fact(4) << \"\\n\";",
     "Work out 4 x 3 x 2 x 1 and print 24."
    ],
    [
     "}",
     "This brace closes the block above. The program moves on."
    ]
   ]
  },
  "fix": {
   "cpp": "#include <iostream>\nint sum(int n) {\n    if (n <= 0) return 1;\n    return n + sum(n - 1);\n}\nint main() { std::cout << sum(3) << \"\\n\"; }"
  }
 },
 cppReferences, cppPointers, cppMemory, cppListsAndDictionaries, cppSets, cppIterators, cppAlgorithms,
 cppOop, cppConstructors, cppEncapsulation, cppInheritance, cppMethodOverloading, cppMethodOverriding, cppPolymorphism, cppAbstraction, cppTemplates, cppExceptions, cppLambdas, cppSmartPointers, cppThreads,
];
