import type { Challenge } from "../define";
import cppOop from "./oop";
import cppConstructors from "./constructors";
import cppEncapsulation from "./encapsulation";
import cppInheritance from "./inheritance";
import cppMethodOverloading from "./method-overloading";
import cppMethodOverriding from "./method-overriding";
import cppPolymorphism from "./polymorphism";
import cppAbstraction from "./abstraction";
import cppTemplates from "./templates";
import cppExceptions from "./exceptions";
import cppLambdas from "./lambdas";
import cppSmartPointers from "./smart-pointers";
import cppThreads from "./threads";
import cppReferences from "./references";
import cppPointers from "./pointers";
import cppMemory from "./memory";
import cppListsAndDictionaries from "./lists-and-dictionaries";
import cppSets from "./sets";
import cppIterators from "./iterators";
import cppAlgorithms from "./algorithms";

export const cppChallenges: (Challenge & { id: string })[] = [
 {
  "id": "variables",
  "goal": "Buy three notebooks costing 15 each and print the total.",
  "expected": "45",
  "meaning": "The compiler found a name it does not know.",
  "cause": "count was never declared.",
  "hint": "Declare count with its type before using it.",
  "steps": [
   "Read the error and find the unknown name.",
   "Add int count = 3; above the print line.",
   "Run the code again."
  ],
  "avoid": "Declare a name before you use it.",
  "broken": "#include <iostream>\nint main() {\n    int cost = 15;\n    std::cout << cost * count << \"\\n\";\n}",
  "fixed": "#include <iostream>\nint main() {\n    int cost = 15;\n    int count = 3;\n    std::cout << cost * count << \"\\n\";\n}"
 },
 {
  "id": "strings",
  "goal": "Print Hello Sam.",
  "expected": "Hello Sam",
  "meaning": "Single quotes hold one character, not text.",
  "cause": "std::string holds text. The + sign joins strings.",
  "hint": "Use double quotes for text.",
  "steps": [
   "Read the first error or the output.",
   "Use double quotes for text.",
   "Run the code again."
  ],
  "avoid": "Include <string> when you use std::string.",
  "broken": "#include <iostream>\n#include <string>\nint main() {\n    std::string word = 'Hello';\n    std::cout << word << \" Sam\\n\";\n}",
  "fixed": "#include <iostream>\n#include <string>\nint main() {\n    std::string word = \"Hello\";\n    std::cout << word << \" Sam\\n\";\n}"
 },
 {
  "id": "conditions",
  "goal": "Print Closed, because the shop is not open.",
  "expected": "Closed",
  "meaning": "A single = stores a value. Use == to compare.",
  "cause": "if checks a true or false question. else runs when it is false.",
  "hint": "Compare with ==, not =.",
  "steps": [
   "Read the first error or the output.",
   "Compare with ==, not =.",
   "Run the code again."
  ],
  "avoid": "Put the question in round brackets.",
  "broken": "#include <iostream>\nint main() {\n    bool open = false;\n    if (open = true) std::cout << \"Open\\n\";\n    else std::cout << \"Closed\\n\";\n}",
  "fixed": "#include <iostream>\nint main() {\n    bool open = false;\n    if (open == true) std::cout << \"Open\\n\";\n    else std::cout << \"Closed\\n\";\n}"
 },
 {
  "id": "switch",
  "goal": "Print only Go.",
  "expected": "Go",
  "meaning": "Without break, the next case also runs.",
  "cause": "switch jumps to the case that matches a whole number or character.",
  "hint": "Add break after the first case.",
  "steps": [
   "Read the first error or the output.",
   "Add break after the first case.",
   "Run the code again."
  ],
  "avoid": "End a case with break.",
  "broken": "#include <iostream>\nint main() {\n    int light = 1;\n    switch (light) {\n        case 1: std::cout << \"Go\\n\";\n        case 2: std::cout << \"Stop\\n\";\n    }\n}",
  "fixed": "#include <iostream>\nint main() {\n    int light = 1;\n    switch (light) {\n        case 1: std::cout << \"Go\\n\"; break;\n        case 2: std::cout << \"Stop\\n\";\n    }\n}"
 },
 {
  "id": "loops",
  "goal": "Add 1 to 4 and print 10.",
  "expected": "10",
  "meaning": "Using < leaves out the last number.",
  "cause": "A for loop has a start, a condition and a step.",
  "hint": "Include the last number.",
  "steps": [
   "Read the first error or the output.",
   "Include the last number.",
   "Run the code again."
  ],
  "avoid": "Use <= when the last number must be included.",
  "broken": "#include <iostream>\nint main() {\n    int total = 0;\n    for (int i = 1; i < 4; i++) total += i;\n    std::cout << total << \"\\n\";\n}",
  "fixed": "#include <iostream>\nint main() {\n    int total = 0;\n    for (int i = 1; i <= 4; i++) total += i;\n    std::cout << total << \"\\n\";\n}"
 },
 {
  "id": "arrays",
  "goal": "Print the last score, 9.",
  "expected": "9",
  "meaning": "C++ does not stop you reading past the end. The result is unreliable.",
  "cause": "An array holds a fixed number of values of one type. Counting starts at 0.",
  "hint": "The last index is 2.",
  "steps": [
   "Read the first error or the output.",
   "The last index is 2.",
   "Run the code again."
  ],
  "avoid": "The last index is the size minus 1.",
  "broken": "#include <iostream>\nint main() {\n    int scores[3] = {7, 8, 9};\n    std::cout << scores[0] << \"\\n\";\n}",
  "fixed": "#include <iostream>\nint main() {\n    int scores[3] = {7, 8, 9};\n    std::cout << scores[2] << \"\\n\";\n}"
 },
 {
  "id": "functions",
  "goal": "Make twice(4) print 8.",
  "expected": "8",
  "meaning": "Forgetting return gives an unreliable result.",
  "cause": "A function takes inputs, does a job and can return a result.",
  "hint": "Twice means multiply by 2.",
  "steps": [
   "Read the first error or the output.",
   "Twice means multiply by 2.",
   "Run the code again."
  ],
  "avoid": "Write the result type before the name.",
  "broken": "#include <iostream>\nint twice(int n) {\n    return n + 2;\n}\nint main() { std::cout << twice(4) << \"\\n\"; }",
  "fixed": "#include <iostream>\nint twice(int n) {\n    return n * 2;\n}\nint main() { std::cout << twice(4) << \"\\n\"; }"
 },
 {
  "id": "recursion",
  "goal": "Make the sum of 1 to 3 print 6.",
  "expected": "6",
  "meaning": "Without a base case the program crashes.",
  "cause": "A recursive function calls itself with a smaller problem.",
  "hint": "The sum of nothing is 0.",
  "steps": [
   "Read the first error or the output.",
   "The sum of nothing is 0.",
   "Run the code again."
  ],
  "avoid": "Every recursion needs a stop rule, called a base case.",
  "broken": "#include <iostream>\nint sum(int n) {\n    if (n <= 0) return 1;\n    return n + sum(n - 1);\n}\nint main() { std::cout << sum(3) << \"\\n\"; }",
  "fixed": "#include <iostream>\nint sum(int n) {\n    if (n <= 0) return 0;\n    return n + sum(n - 1);\n}\nint main() { std::cout << sum(3) << \"\\n\"; }"
 },
 cppReferences, cppPointers, cppMemory, cppListsAndDictionaries, cppSets, cppIterators, cppAlgorithms,
 cppOop, cppConstructors, cppEncapsulation, cppInheritance, cppMethodOverloading, cppMethodOverriding, cppPolymorphism, cppAbstraction, cppTemplates, cppExceptions, cppLambdas, cppSmartPointers, cppThreads,
];
