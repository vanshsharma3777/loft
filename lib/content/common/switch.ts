import type { Topic } from "../../content";

export const switchCase: Topic = {
  differences: {
    "go": "Go stops after the matching case unless you explicitly use fallthrough.",
    "java": "In this Java switch, break stops execution before the next case."
  },
  guides: {
    java: {
      category: "Control flow",
      tags: "Switch,Case,Default,Break,Fallthrough",
      description: "A school uses the numbers 1, 2 and 3 for three club days. How can a screen show the day name and catch a wrong number?",
      overview: "A switch chooses what to do with one value. Each case is a choice with a label. The default is a backup when none of the labels match.",
      rule: "In this version of switch, use break to leave after a choice. Otherwise Java can run the steps below it too.",
      use: "Use a switch to look up a small set of known codes.",
      avoid: "For a range such as every price above 50, an if test is easier to read.",
      why: "Putting all the day numbers together makes it easy to spot a missing day.",
      how: "Read day once. Find its matching case, print the name and leave the switch. Try a number outside the list to see the backup.",
      mistakes: "Without break after Monday, Tuesday may print too. Make sure an unknown day gets a helpful message.",
      uses: "A vending machine can use a button number to choose a drink.",
    },
  },
  guide: {
    category: "Control flow",
    tags: "Switch,Case,Default,Break,Fallthrough",
    description: "Learn how to execute different blocks of code based on the value of an expression. Switch statements provide an organized alternative to writing multiple if-else conditions when comparing one value against several possible options. Each case represents a possible value, and the default case handles situations where none of the cases match.",
    overview: "Imagine visiting a restaurant and looking at its menu. You choose an item by selecting its number. If you select 1, you get a burger. If you select 2, you get pizza. If you select 3, you get pasta. Instead of checking every possible choice separately using multiple if-else conditions, a program can use a switch statement to match your selection against different cases. Each case represents a possible value and contains the instructions that should execute when that value matches. If none of the cases match, an optional default case provides a fallback action. Switch statements make programs easier to organize when a single expression needs to be compared against several fixed values.",
    rule: "A switch statement evaluates an expression and compares its value against multiple case labels. When a matching case is found, the statements inside that case are executed. The break statement is commonly used to exit the switch after executing a matching case, preventing execution from continuing into subsequent cases in languages that support fallthrough. The default case is optional and executes when no case matches. Some languages handle case execution differently. For example, Python uses match-case instead of a traditional switch statement, while Rust uses match expressions. Always understand the language-specific rules before writing switch-based logic.",
    use: "Use switch statements when one variable or expression needs to be compared against several known values. They are useful for menu-driven programs, calculator operations, HTTP status handling, command selection, application modes, and state management. A switch statement is particularly useful when multiple if-else conditions would make the same decision logic difficult to read. It allows each possible value to have its own clearly organized execution path.",
    avoid: "Do not use switch statements when the conditions involve complex comparisons such as checking whether a number is greater than a particular value or whether multiple unrelated conditions are true. Traditional switch statements are generally designed to compare an expression against specific values. For ranges, logical combinations, or more complicated conditions, if-else statements are often more appropriate. Also, avoid unnecessary switch statements when only one or two simple conditions need to be checked.",
    why: "Consider building a calculator that accepts two numbers and an operator. The operator can be addition, subtraction, multiplication, or division. Each operator requires a different mathematical operation, but the program only needs to examine one value to decide what to do. We can create four cases: '+', '-', '*', and '/'. When the user enters '+', the addition operation executes. When the user enters '-', subtraction executes, and the same pattern applies to the remaining operators. A default case can handle an unsupported operator. This approach keeps the calculator's decision-making logic organized instead of writing several separate if-else conditions.",
    how: "Start by defining a variable that contains the value you want to evaluate. Next, write a switch statement using that variable or expression. Inside the switch, define individual cases for the values you want to handle. Write the required instructions inside each case. In languages such as Java, C++, and JavaScript, use break to exit the switch after a matching case executes. Add a default case to handle unexpected values. For example, if a variable called day contains the value 2, a switch statement can match case 2 and display Tuesday. The program then exits the switch instead of executing the remaining cases.",
    mistakes: "A common beginner mistake is forgetting the break statement in languages where cases fall through by default. Without break, execution may continue into the next case even after a matching case has been found. Another mistake is forgetting the default case, which can leave unexpected values without a meaningful response. Beginners also sometimes confuse switch statements with if-else conditions and try to use comparison operators such as greater than or less than directly in traditional case labels. Remember that language behavior differs: JavaScript and C++ support traditional switch fallthrough, Go automatically exits a case unless fallthrough is specified, and Rust's match expression requires exhaustive pattern handling. Python uses match-case and does not have a traditional switch statement.",
    uses: "Switch statements are used throughout software development. Web applications use them to handle different user actions and application states. Backend services use them to process different request types and HTTP methods. Compilers use switch-like constructs to process tokens and instructions. Command-line applications use them to select operations based on user input. State machines also use switch statements to determine what action should happen when an application enters a particular state."
  },
  id: "switch",
  title: "Switch Case",
  realWorld: "Imagine ordering food from a restaurant menu. You select an item by entering its number. If you enter 1, the restaurant prepares a burger. If you enter 2, it prepares pizza. If you enter 3, it prepares pasta. If you enter an unsupported number, the restaurant informs you that the selection is unavailable. A switch statement works similarly by matching a selected value against different cases and executing the corresponding instructions.",
  idea: "A switch statement evaluates one expression and compares it against multiple possible values. Each case represents a possible match and contains the instructions to execute. If a matching case is found, its instructions run. A default case handles values that do not match any available case. In languages with traditional switch behavior, break prevents execution from continuing into subsequent cases. Although the concept is similar across languages, their syntax and execution rules can differ.",
  bridge: "The idea of selecting an execution path based on a value is common across programming languages. Python provides match-case, which was introduced in Python 3.10, instead of a traditional switch statement. Go provides switch statements that automatically exit a case unless fallthrough is explicitly used. Rust uses match expressions, which must cover all possible patterns. Java, C++, and JavaScript provide switch statements with case and default labels. JavaScript and C++ traditionally require break to prevent fallthrough. Understanding these differences helps you recognize the same control-flow concept across different languages.",
  predict: {
    question: "Which weekday is printed for day 3?",
    answer: "Wednesday"
  },
  expected: "Wednesday",
  code: {
    java: [
      [
        "public class Main {",
        "A class groups code under one name. Main holds the steps that start this program."
      ],
      [
        "    public static void main(String[] args) {",
        "Java starts in main, a named set of steps. Public and static let Java run it directly, and void means it sends no value back. String[] args holds any words supplied at startup."
      ],
      [
        "        int day = 3;",
        "The number in day tells us which day to show. Here we start with day three."
      ],
      [
        "        switch (day) {",
        "Switch checks one value against several choices. The value to check is day."
      ],
      [
        "            case 1:",
        "Case 1 marks the choice for day 1. The current day is different, so Java keeps looking."
      ],
      [
        "                System.out.println(\"Monday\");",
        "Print Monday for this choice. Java skips it for day three."
      ],
      [
        "                break;",
        "Break ends the switch. It stops Java from running the next choice too."
      ],
      [
        "            case 2:",
        "Case 2 marks the choice for day 2. The current day is different, so Java keeps looking."
      ],
      [
        "                System.out.println(\"Tuesday\");",
        "Print Tuesday for this choice. Java skips it for day three."
      ],
      [
        "                break;",
        "Break ends the switch. It stops Java from running the next choice too."
      ],
      [
        "            case 3:",
        "Case 3 marks the choice for day 3. The current day matches, so Java starts here."
      ],
      [
        "                System.out.println(\"Wednesday\");",
        "Print Wednesday for this choice. This is the line we reach for day three."
      ],
      [
        "                break;",
        "Break ends the switch. It stops Java from running the next choice too."
      ],
      [
        "            default:",
        "Default is the backup choice. It runs when none of the day numbers match."
      ],
      [
        "                System.out.println(\"Invalid day\");",
        "Show a message for an unknown day. Try day four to reach this line."
      ],
      [
        "        }",
        "This brace ends the switch. The program continues after the selected choice."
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
    java: "public class Main {\n    public static void main(String[] args) {\n        int day = 3;\n        switch (day) {\n            case 1:\n                System.out.println(\"Monday\");\n                break;\n            case 2:\n                System.out.println(\"Tuesday\");\n                break;\n            case 3:\n                System.out.println(\"Wednesday\");\n                break;\n            default:\n                System.out.println(\"Invalid day\");\n        }\n    }\n}"
  }
};

export const goSwitch: Topic = {
  guide: {
    category: "Basics",
    tags: "Switch,Go",
    description: "A three-day event uses day numbers. Which weekday is day three?",
    overview: "A switch compares one value with choices called cases. The first matching case runs.",
    rule: "Use default when no case matches.",
    use: "Match one number against several known values.",
    avoid: "Use if for one yes or no check.",
    why: "Each weekday stays beside its number.",
    how: "Read the day, find its case and print the label.",
    mistakes: "Go stops after the matching case. You usually need no break command.",
    uses: "A menu can turn a button number into an action.",
  },
  id: "switch",
  title: "Switch",
  realWorld: "A three-day event uses day numbers. Which weekday is day three?",
  idea: "Use default when no case matches.",
  bridge: "Python has match and case. Go uses switch and a default choice.",
  predict: { question: "Which weekday appears?", answer: "Wednesday" },
  expected: "Wednesday",
  code: {
    go: [
      ["package main", "A package groups Go code. The name main marks a program you can run."],
      ["import \"fmt\"", "Import makes another package available. The fmt package has tools for printing."],
      ["func main() {", "The word func defines a function, a named group of steps. Go starts in main and the brace opens its steps."],
      ["\tday := 3", "Save the event day. The first day is Monday."],
      ["\tswitch day {", "Compare day with each case. The braces hold all the choices."],
      ["\tcase 1:", "Check for the first day. A match runs the next line."],
      ["\t\tfmt.Println(\"Monday\")", "Print the first weekday. Go then leaves the switch."],
      ["\tcase 2:", "Check for the second day. Other numbers skip this case."],
      ["\t\tfmt.Println(\"Tuesday\")", "Print the second weekday. This ends the matching case."],
      ["\tcase 3:", "Check for the last event day. Its number is three."],
      ["\t\tfmt.Println(\"Wednesday\")", "Print the third weekday. Skip the default choice."],
      ["\tdefault:", "Handle all remaining numbers. Try four to see this path."],
      ["\t\tfmt.Println(\"Invalid day\")", "Explain that the event has no such day. No weekday is printed here."],
      ["\t}", "Close the switch. The choice is complete."],
      ["}", "Close the main function. The program ends when main returns."],
    ],
  },
  fix: { go: "package main\nimport \"fmt\"\nfunc main() {\n    light := \"red\"\n    switch light {\n    case \"blue\": fmt.Println(\"Stop\")\n    default: fmt.Println(\"Wait\")\n    }\n}" },
};
