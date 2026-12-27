import type { Topic } from "../content";

export const conditions: Topic = {
  guide: {
    "category": "Control flow",
    "tags": "If,Else,Comparison",
    "description": "Choose which steps to run by asking a yes-or-no question.",
    "overview": "A condition is a question with two possible answers. Each path the program can take is called a branch.",
    "rule": "Run the if branch for yes. Run the else branch for no.",
    "use": "A decision depends on an amount, a date or another value.",
    "avoid": "Both steps must always run.",
    "why": "A shop offers free delivery on orders of $50 or more. The checkout needs to decide which message to show for a bill of exactly $50.",
    "how": "Read the bill and compare it with the cutoff. The sign >= means greater than or equal to. Try changing the bill to 49 and then 51 in Practice.",
    "mistakes": "The sign > leaves out the cutoff itself. Check one value below the limit, the limit itself and one value above it.",
    "uses": "Online stores choose delivery fees. A login form can show a warning when a field is empty."
  },
  "id": "conditions",
  "title": "Conditions",
  "realWorld": "A shop offers free delivery on orders of $50 or more. Your bill is exactly $50. Do you pay for delivery?",
  "idea": "A condition is a yes-or-no question. If the answer is yes, the program runs the if part. Otherwise it runs the else part. Each path is called a branch. Only one branch runs.",
  "bridge": "Python uses a colon and spaces to group steps. Go, Rust and Java use braces { } instead.",
  "differences": {
    "python": "Spaces at the start of a line show which branch it belongs to.",
    "go": "Go uses := to give total its first value.",
    "rust": "Rust uses let to name the value and println! to print text.",
    "java": "Java puts parentheses around the question after if."
  },
  "predict": {
    "question": "Which word does the program print for a $50 bill?",
    "answer": "Free"
  },
  "expected": "Free",
  "fixTask": "Run the code. It charges for delivery on a $50 bill. Change only the comparison so $49 still costs money and $50 gets free delivery.",
  "code": {
    "python": [
      ["total = 50", "Store the order amount under the name total. We need a bill to test the delivery rule. It starts at 50, exactly at the cutoff."],
      ["if total >= 50:", "Check whether total is at least 50. The equals sign includes orders right at the cutoff. For 50 the answer is yes, so the first path runs."],
      ["    print(\"Free\")", "Show Free so the shopper knows there is no delivery charge. This line runs because the order meets the rule. The bill stays at 50."],
      ["else:", "The word else starts the path for a no answer. We need it for orders below 50. This order qualifies, so the program skips that path."],
      ["    print(\"Paid\")", "Show Paid when the order is too small for free delivery. This tells the shopper a charge applies. At 50 this line is skipped and the screen still says Free."]
    ],
    "go": [
      ["package main", "A package is a group of Go files. Calling this one main tells Go it can run as a program. No values are stored yet."],
      ["import \"fmt\"", "Bring in fmt, a set of tools for showing text and numbers. We need its Println tool later. Nothing appears on screen yet."],
      ["func main() {", "The program starts inside main. This groups the steps the computer should run first. No numbers have changed yet."],
      ["    total := 50", "Store the order amount under the name total. We need a bill to test the delivery rule. It starts at 50, exactly at the cutoff."],
      ["    if total >= 50 {", "Check whether total is at least 50. The equals sign includes orders right at the cutoff. For 50 the answer is yes, so the first path runs."],
      ["        fmt.Println(\"Free\")", "Show Free so the shopper knows there is no delivery charge. This line runs because the order meets the rule. The bill stays at 50."],
      ["    } else {", "The word else starts the path for a no answer. We need it for orders below 50. This order qualifies, so the program skips that path."],
      ["        fmt.Println(\"Paid\")", "Show Paid when the order is too small for free delivery. This tells the shopper a charge applies. At 50 this line is skipped and the screen still says Free."],
      [
        "    }",
        ""
      ],
      [
        "}",
        ""
      ]
    ],
    "rust": [
      ["fn main() {", "The program starts inside main. This groups the steps the computer should run first. No numbers have changed yet."],
      ["    let total = 50;", "Store the order amount under the name total. We need a bill to test the delivery rule. It starts at 50, exactly at the cutoff."],
      ["    if total >= 50 {", "Check whether total is at least 50. The equals sign includes orders right at the cutoff. For 50 the answer is yes, so the first path runs."],
      ["        println!(\"Free\");", "Show Free so the shopper knows there is no delivery charge. This line runs because the order meets the rule. The bill stays at 50."],
      ["    } else {", "The word else starts the path for a no answer. We need it for orders below 50. This order qualifies, so the program skips that path."],
      ["        println!(\"Paid\");", "Show Paid when the order is too small for free delivery. This tells the shopper a charge applies. At 50 this line is skipped and the screen still says Free."],
      [
        "    }",
        ""
      ],
      [
        "}",
        ""
      ]
    ],
    "java": [
      ["class Main {", "A class groups related code under one name. Main holds the steps that start this program. No values change here."],
      ["    public static void main(String[] args) {", "The program starts inside main. This groups the steps the computer should run first. No numbers have changed yet."],
      ["        int total = 50;", "Store the order amount under the name total. We need a bill to test the delivery rule. It starts at 50, exactly at the cutoff."],
      ["        if (total >= 50) {", "Check whether total is at least 50. The equals sign includes orders right at the cutoff. For 50 the answer is yes, so the first path runs."],
      ["            System.out.println(\"Free\");", "Show Free so the shopper knows there is no delivery charge. This line runs because the order meets the rule. The bill stays at 50."],
      ["        } else {", "The word else starts the path for a no answer. We need it for orders below 50. This order qualifies, so the program skips that path."],
      ["            System.out.println(\"Paid\");", "Show Paid when the order is too small for free delivery. This tells the shopper a charge applies. At 50 this line is skipped and the screen still says Free."],
      [
        "        }",
        ""
      ],
      [
        "    }",
        ""
      ],
      [
        "}",
        ""
      ]
    ]
  },
  "fix": {
    "python": "total = 50\nif total > 50:\n    print(\"Free\")\nelse:\n    print(\"Paid\")",
    "go": "package main\nimport \"fmt\"\nfunc main() {\n    total := 50\n    if total > 50 {\n        fmt.Println(\"Free\")\n    } else {\n        fmt.Println(\"Paid\")\n    }\n}",
    "rust": "fn main() {\n    let total = 50;\n    if total > 50 {\n        println!(\"Free\");\n    } else {\n        println!(\"Paid\");\n    }\n}",
    "java": "class Main {\n    public static void main(String[] args) {\n        int total = 50;\n        if (total > 50) {\n            System.out.println(\"Free\");\n        } else {\n            System.out.println(\"Paid\");\n        }\n    }\n}"
  }
};
