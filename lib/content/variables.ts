import type { Topic } from "../content";

export const variables: Topic = {
  guide: {
    "category": "Fundamentals",
    "tags": "Names,Values,Arithmetic",
    "description": "Give a value a name so you can use it again.",
    "overview": "A variable is a name for a value. A ticket price and the number of tickets are two separate facts about one purchase.",
    "rule": "Give each name one clear job. Use the name wherever you need its value.",
    "use": "A price appears in several calculations or may change later.",
    "avoid": "A second name would only repeat the same fact.",
    "why": "A customer changes an order from two tickets to three. If you store the price and quantity separately, you only need to change the quantity.",
    "how": "Set price to the cost of one ticket. Set qty to the number of tickets. The star between them means multiply. Printing the result shows the bill on screen.",
    "mistakes": "A number inside quotes is text. Use 40 for a price you want to multiply. Use quotes for a label like “Ticket”.",
    "uses": "Shopping carts keep track of prices and quantities. Games use variables to remember a score."
  },
  "id": "variables",
  "title": "Variables",
  "realWorld": "Tracking a cart total",
  "code": {
    "python": [
      ["price = 40", "Give the name price to the cost of one ticket. We keep the price separate so we can change it later. Its value is now 40."],
      ["qty = 2", "Store the number of tickets in qty, short for quantity. We need this number to work out the bill. It starts at 2."],
      ["print(price * qty)", "The star means multiply. We need the cost of both tickets, so we multiply 40 by 2. The screen shows 80 and both names keep their values."]
    ],
    "go": [
      ["package main", "A package is a group of Go files. Calling this one main tells Go it can run as a program. No values are stored yet."],
      ["import \"fmt\"", "Bring in fmt, a set of tools for showing text and numbers. We need its Println tool later. Nothing appears on screen yet."],
      ["func main() {", "The program starts inside main. This groups the steps the computer should run first. No numbers have changed yet."],
      ["\tprice, qty := 40, 2", "The := sign creates names and gives them values. We need both the ticket price and the number of tickets. The first name gets 40 and the second gets 2."],
      ["\tfmt.Println(price * qty)", "The star means multiply. We need the cost of both tickets, so we multiply 40 by 2. The screen shows 80 and both names keep their values."],
      [
        "}",
        ""
      ]
    ],
    "java": [
      ["class Main {", "A class groups related code under one name. Main holds the steps that start this program. No values change here."],
      ["  public static void main(String[] args) {", "The program starts inside main. This groups the steps the computer should run first. No numbers have changed yet."],
      ["    int price = 40;", "Give the name price to the cost of one ticket. We keep the price separate so we can change it later. Its value is now 40."],
      ["    int qty = 2;", "Store the number of tickets in qty, short for quantity. We need this number to work out the bill. It starts at 2."],
      ["    System.out.println(price * qty);", "The star means multiply. We need the cost of both tickets, so we multiply 40 by 2. The screen shows 80 and both names keep their values."],
      [
        "  }",
        ""
      ],
      [
        "}",
        ""
      ]
    ],
    "rust": [
      ["fn main() {", "The program starts inside main. This groups the steps the computer should run first. No numbers have changed yet."],
      ["    let price = 40;", "Give the name price to the cost of one ticket. We keep the price separate so we can change it later. Its value is now 40."],
      ["    let qty = 2;", "Store the number of tickets in qty, short for quantity. We need this number to work out the bill. It starts at 2."],
      ["    println!(\"{}\", price * qty);", "The star means multiply. We need the cost of both tickets, so we multiply 40 by 2. The screen shows 80 and both names keep their values."],
      [
        "}",
        ""
      ]
    ]
  },
  "bridge": "Python names can change type. Java uses int here, while Go and Rust infer an integer type. Rust bindings are immutable by default.",
  "predict": {
    "question": "What does it print?",
    "answer": "80"
  },
  "fix": {
    "python": "price = \"40\"\nprint(price + 40)",
    "go": "package main\nimport \"fmt\"\nfunc main() {\n\tvar price int = \"40\"\n\tfmt.Println(price + 40)\n}",
    "java": "class Main {\n  public static void main(String[] args) {\n    int price = 40;\n    int qty = 2;\n    System.out.println(price + qty);\n  }\n}",
    "rust": "fn main() {\n    let price = 40;\n    let qty = 2;\n    println!(\"{}\", price + qty);\n}"
  },
  "expected": "80"
};
