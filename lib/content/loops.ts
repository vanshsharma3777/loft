import type { Topic } from "../content";

export const loops: Topic = {
  guide: {
    "category": "Control flow",
    "tags": "Repetition,Counting,Totals",
    "description": "Repeat a set of steps without writing them again.",
    "overview": "A loop runs the same steps for several values. Each turn handles one value and can update a total.",
    "rule": "Set up the total once before the loop. Add to it inside the loop.",
    "use": "You need to do the same job for every item.",
    "avoid": "Each item needs completely different steps.",
    "why": "A shop sells one item on Monday, two on Tuesday and three on Wednesday. Writing a new line for every day would get tiring over a whole year.",
    "how": "Start with zero. Take one day at a time and add its sales to the previous total. Print the result after the last turn.",
    "mistakes": "Starting the total at zero inside the loop loses earlier sales. Also check whether the last day is included.",
    "uses": "A checkout adds each item in a cart. A photo editor resizes every image in a folder."
  },
  "id": "loops",
  "title": "Loops",
  "realWorld": "Adding up daily sales",
  "code": {
    "python": [
      ["total = 0", "Set total to zero before the loop starts. This gives us a place to add each sale. We have counted nothing so far."],
      ["for i in range(1, 4):", "A loop repeats steps, and range gives it numbers in order. We need three days, so i takes the values 1, 2 and 3. Python stops before 4."],
      ["    total += i", "Add the current number i to total. This keeps the sum of all the numbers we have seen. The total starts at 0, then becomes 1, 3 and 6."],
      ["print(total)", "Show total after the loop ends. We want one answer for all three days. The screen shows 6 and total stays at 6."]
    ],
    "go": [
      ["package main", "A package is a group of Go files. Calling this one main tells Go it can run as a program. No values are stored yet."],
      ["import \"fmt\"", "Bring in fmt, a set of tools for showing text and numbers. We need its Println tool later. Nothing appears on screen yet."],
      ["func main() {", "The program starts inside main. This groups the steps the computer should run first. No numbers have changed yet."],
      ["\ttotal := 0", "Set total to zero before the loop starts. This gives us a place to add each sale. We have counted nothing so far."],
      ["\tfor i := 1; i <= 3; i++ {", "Start i at 1 and repeat while i is at most 3. The two plus signs add one after each turn. This gives us three turns before i reaches 4."],
      ["\t\ttotal += i", "Add the current number i to total. This keeps the sum of all the numbers we have seen. The total starts at 0, then becomes 1, 3 and 6."],
      [
        "\t}",
        ""
      ],
      ["\tfmt.Println(total)", "Show total after the loop ends. We want one answer for all three days. The screen shows 6 and total stays at 6."],
      [
        "}",
        ""
      ]
    ],
    "rust": [
      ["fn main() {", "The program starts inside main. This groups the steps the computer should run first. No numbers have changed yet."],
      ["    let mut total = 0;", "Give total the value 0. The word mut means we can change it. We need that permission to add each sale."],
      ["    for i in 1..=3 {", "Repeat the next steps for each number from 1 through 3. The equals sign includes the last number. That gives i the values 1, 2 and 3."],
      ["        total += i;", "Add the current number i to total. This keeps the sum of all the numbers we have seen. The total starts at 0, then becomes 1, 3 and 6."],
      [
        "    }",
        ""
      ],
      ["    println!(\"{}\", total);", "Show total after the loop ends. We want one answer for all three days. The screen shows 6 and total stays at 6."],
      [
        "}",
        ""
      ]
    ],
    "java": [
      ["class Main {", "A class groups related code under one name. Main holds the steps that start this program. No values change here."],
      ["  public static void main(String[] args) {", "The program starts inside main. This groups the steps the computer should run first. No numbers have changed yet."],
      ["    int total = 0;", "Set total to zero before the loop starts. This gives us a place to add each sale. We have counted nothing so far."],
      ["    for (int i = 1; i <= 3; i++) {", "Start i at 1 and repeat while i is at most 3. The two plus signs add one after each turn. This gives us three turns before i reaches 4."],
      ["        total += i;", "Add the current number i to total. This keeps the sum of all the numbers we have seen. The total starts at 0, then becomes 1, 3 and 6."],
      [
        "    }",
        ""
      ],
      ["    System.out.println(total);", "Show total after the loop ends. We want one answer for all three days. The screen shows 6 and total stays at 6."],
      [
        "  }",
        ""
      ],
      [
        "}",
        ""
      ]
    ]
  },
  "bridge": "Python range stops before 4. Java and Go check i <= 3. Rust includes both endpoints with 1..=3.",
  "predict": {
    "question": "Final total?",
    "answer": "6"
  },
  "fix": {
    "rust": "fn main() {\n    let total = 0;\n    for i in 1..=3 { total += i; }\n    println!(\"{total}\");\n}",
    "java": "class Main {\n  public static void main(String[] args) {\n    int total = 0;\n    for (int i = 1; i <= 3; i++) {\n        total -= i;\n    }\n    System.out.println(total);\n  }\n}",
    "go": "package main\nimport \"fmt\"\nfunc main() {\n\ttotal := 0\n\tfor i := 1; i <= 3; i++ {\n\t\ttotal -= i\n\t}\n\tfmt.Println(total)\n}",
    "python": "total = 0\nfor i in range(1, 4):\n    total -= i\nprint(total)"
  },
  "expected": "6"
};

export const javaLoops = [
  {
    "title": "for",
    "lines": [
      ["class Main {", "A class groups related code under one name. Main holds the steps that start this program. No values change here."],
      ["  public static void main(String[] args) {", "The program starts inside main. This groups the steps the computer should run first. No numbers have changed yet."],
      ["    int total = 0;", "Set total to zero before the loop starts. This gives us a place to add each sale. We have counted nothing so far."],
      ["    for (int i = 1; i <= 3; i++) {", "Start i at 1 and repeat while i is at most 3. The two plus signs add one after each turn. This gives us three turns before i reaches 4."],
      ["        total += i;", "Add the current number i to total. This keeps the sum of all the numbers we have seen. The total starts at 0, then becomes 1, 3 and 6."],
      [
        "    }",
        ""
      ],
      ["    System.out.println(total);", "Show total after the loop ends. We want one answer for all three days. The screen shows 6 and total stays at 6."],
      [
        "  }",
        ""
      ],
      [
        "}",
        ""
      ]
    ]
  },
  {
    "title": "Enhanced for",
    "lines": [
      ["class Main {", "A class groups related code under one name. Main holds the steps that start this program. No values change here."],
      ["  public static void main(String[] args) {", "The program starts inside main. This groups the steps the computer should run first. No numbers have changed yet."],
      ["    int total = 0;", "Set total to zero before the loop starts. This gives us a place to add each sale. We have counted nothing so far."],
      ["    int[] sales = {1, 2, 3};", "Store the three sales in an array, a list of values in order. This lets us visit each sale once. The list holds 1, 2 and 3."],
      ["    for (int amount : sales) {", "Take one sale at a time from the list. We need each amount once to avoid counting it twice. The name amount gets 1, then 2, then 3."],
      ["        total += amount;", "Add this sale to the previous total. We keep earlier days in the sum. The total goes from 0 to 1, then 3 and 6."],
      [
        "    }",
        ""
      ],
      ["    System.out.println(total);", "Show total after the loop ends. We want one answer for all three days. The screen shows 6 and total stays at 6."],
      [
        "  }",
        ""
      ],
      [
        "}",
        ""
      ]
    ]
  },
  {
    "title": "while",
    "lines": [
      ["class Main {", "A class groups related code under one name. Main holds the steps that start this program. No values change here."],
      ["  public static void main(String[] args) {", "The program starts inside main. This groups the steps the computer should run first. No numbers have changed yet."],
      ["    int total = 0;", "Set total to zero before the loop starts. This gives us a place to add each sale. We have counted nothing so far."],
      ["    int i = 1;", "Set i to 1 for day one. We need to know which day comes next. The loop starts with the first day ready."],
      ["    while (i <= 3) {", "Check the day before each turn. We need to stop after day three. When i reaches 4 the answer changes to no."],
      ["        total += i;", "Add the current number i to total. This keeps the sum of all the numbers we have seen. The total starts at 0, then becomes 1, 3 and 6."],
      ["        i++;", "Move to the next day by adding one to i. This keeps us from counting the same day forever. The day changes from 1 to 2, then 3 and 4."],
      [
        "    }",
        ""
      ],
      ["    System.out.println(total);", "Show total after the loop ends. We want one answer for all three days. The screen shows 6 and total stays at 6."],
      [
        "  }",
        ""
      ],
      [
        "}",
        ""
      ]
    ]
  },
  {
    "title": "do … while",
    "lines": [
      ["class Main {", "A class groups related code under one name. Main holds the steps that start this program. No values change here."],
      ["  public static void main(String[] args) {", "The program starts inside main. This groups the steps the computer should run first. No numbers have changed yet."],
      ["    int total = 0;", "Set total to zero before the loop starts. This gives us a place to add each sale. We have counted nothing so far."],
      ["    int i = 1;", "Set i to 1 for day one. We need to know which day comes next. The loop starts with the first day ready."],
      ["    do {", "Start the first turn before checking the day. This makes sure we count at least one sale. The first turn starts with i equal to 1."],
      ["        total += i;", "Add the current number i to total. This keeps the sum of all the numbers we have seen. The total starts at 0, then becomes 1, 3 and 6."],
      ["        i++;", "Move to the next day by adding one to i. This keeps us from counting the same day forever. The day changes from 1 to 2, then 3 and 4."],
      ["    } while (i <= 3);", "Check the day after each turn. We repeat only while another day remains. At 4 the loop stops with a total of 6."],
      ["    System.out.println(total);", "Show total after the loop ends. We want one answer for all three days. The screen shows 6 and total stays at 6."],
      [
        "  }",
        ""
      ],
      [
        "}",
        ""
      ]
    ]
  }
] satisfies {title: string; lines: [string,string][]}[];
