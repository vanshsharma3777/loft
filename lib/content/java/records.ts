import type { Topic } from "../../content";

export const records: Topic = {
  guide: {
    category: "Advanced",
    tags: "Records,Components,Reading values",
    description: "A concert ticket needs a row letter and a seat number. How can a scanner read both details from one ticket?",
    overview: "A record is a short way to write a class that carries data. Each named detail is called a component. Our Seat record has two components, row and number. Java creates a way to read each one.",
    rule: "List the components in parentheses after the record name. Supply values in that order and use the component names with parentheses to read them.",
    use: "Use a record for a small group of facts that belong together, like the row and number on a printed ticket.",
    avoid: "If an object needs to replace its own values often, an ordinary class may be clearer. A record cannot replace its components after it is made.",
    why: "Separate row and number values can get mixed up between customers. Passing one Seat keeps the pair together. Java writes the setup and reading steps for you.",
    how: "Make a Seat with the letter C and the number 7. Read the row first. Join the seat number to that text to form the code the usher sees.",
    mistakes: "Write row() to read the row from outside the record. The parentheses matter. If a record holds a list, the list itself can still change.",
    uses: "A map can keep two coordinates in a record. A shop can keep a product code and a price together on a receipt.",
  },
  id: "records",
  title: "Records",
  realWorld: "A concert ticket needs a row letter and a seat number. How can a scanner read both details from one ticket?",
  idea: "List the components in parentheses after the record name. Supply values in that order and use the component names with parentheses to read them.",
  bridge: "A Python data class can also group related values. Java records use small reading methods such as row(). This example needs Java 16 or newer.",
  predict: { question: "What seat code does the scanner print?", answer: "C7" },
  expected: "C7",
  code: {
    java: [
      [
        "class Main {",
        "A class groups related code under one name. Main holds the starting steps of this program."
      ],
      [
        "  public static void main(String[] args) {",
        "Java starts in main. Public and static let Java call it directly, and void means it sends nothing back. String[] args holds any words supplied at startup."
      ],
      [
        "    Seat seat = new Seat(\"C\", 7);",
        "The word new makes one Seat. The first value fills row and the second fills number."
      ],
      [
        "    String code = seat.row() + seat.number();",
        "The two methods read the saved details. The row is text, so + joins the number to it."
      ],
      [
        "    System.out.println(code);",
        "Show the seat code on one line. No space is added between the two parts."
      ],
      [
        "  }",
        "This brace ends main. There are no more steps to run."
      ],
      [
        "}",
        "This closes the Main class. Its starting steps are complete."
      ],
      [
        "record Seat(String row, int number) {}",
        "The word record asks Java to create a class for these two details. String means text and int means a whole number. The empty braces mean we need no extra steps."
      ],
    ],
  },
  fix: {
    java: `class Main {
  public static void main(String[] args) {
    Size box = new Size(6, 9);
    System.out.println(box.width());
  }
}
record Size(int width, int height) {}`,
  },
};
