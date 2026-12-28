import type { Topic } from "../../content";

export const abstraction: Topic = {
  guide: {
    category: "Program structure",

    tags: "Abstract classes,Abstract methods,Postage",

    description:
      "A post office prints the same label for every parcel. How can each parcel choose its postage while the label stays the same?",

    overview:
      "Postage is the cost of sending a parcel. A class is a plan for making objects. Our Parcel plan knows how to write a label. It leaves one method, a named action called postage, for each kind of parcel to finish.",

    rule:
      "Mark the unfinished method abstract. A class with an unfinished method must also be abstract. Make objects only from a class that finishes all the required steps.",

    use:
      "Use an abstract class when several related objects follow the same steps but supply different details. Here they share the label text.",

    avoid:
      "If every parcel has one fixed price, store that number directly. There is no missing calculation to leave for another class.",

    why:
      "Typing the same label text in several classes makes it easy to miss one when the wording changes. A shared label method gives the post office one place to edit.",

    how:
      "Make a BookParcel and ask for its label. The shared method writes the word Postage and asks the book parcel for its price. It joins the two parts into one line.",

    mistakes:
      "Java cannot make a plain Parcel because it lacks a price rule. The unfinished method ends with a semicolon. The finished version needs braces around its steps.",

    uses:
      "A report can share a title and closing line while each department supplies its own figures. A game can share a turn while each player chooses a move."
  },

  id: "abstraction",
  title: "Abstraction",

  realWorld:
    "A post office prints the same label for every parcel. How can each parcel choose its postage while the label stays the same?",

  idea:
    "Abstraction means showing the action people need and keeping the details behind it. An abstract class can finish some steps and leave others for a more specific class.",

  bridge:
    "Python can use the abc module, a set of tools for unfinished classes. Java uses the word abstract directly on a class or method.",

  predict: {
    question: "What complete line appears on the book parcel label?",
    answer: "Postage: 4"
  },

  expected: "Postage: 4",

  code: {
    java: [
      [
        "class Main {",
        "A class is a plan for a kind of object. Main holds the steps that start this program."
      ],
      [
        "  public static void main(String[] args) {",
        "Java starts in main, a method or named set of steps. Public lets Java reach it, static lets it run without an object, and void means it sends nothing back. String[] args holds any starting words."
      ],
      [
        "    Parcel book = new BookParcel();",
        "The name book can hold any Parcel. The word new makes a BookParcel with a finished price rule."
      ],
      [
        "    System.out.println(book.label());",
        "Ask the book parcel for its label. The print command shows the complete text."
      ],
      [
        "  }",
        "This brace ends main. Java has reached the end of the starting steps."
      ],
      [
        "}",
        "This brace closes Main. All its methods are now defined."
      ],
      [
        "abstract class Parcel {",
        "This is a shared plan with one missing step. Abstract means Java cannot make a plain Parcel from it."
      ],
      [
        "  abstract int postage();",
        "The word int promises a whole number. The semicolon ends this request without giving the calculation."
      ],
      [
        "  String label() {",
        "String means text. This method builds the same kind of label for every parcel."
      ],
      [
        "    return \"Postage: \" + postage();",
        "Ask this parcel for its postage. The plus sign joins the text and the number, and return sends the label back."
      ],
      [
        "  }",
        "This closes the label method. It works with any finished postage rule."
      ],
      [
        "}",
        "This closes Parcel. The shared plan still needs a price from a specific kind of parcel."
      ],
      [
        "class BookParcel extends Parcel {",
        "The word extends makes BookParcel a kind of Parcel. It gets the label method from Parcel."
      ],
      [
        "  @Override int postage() { return 4; }",
        "The note @Override asks Java to check the method matches the missing step. This version gives a book parcel a price of four."
      ],
      [
        "}",
        "This ends BookParcel. It has all the steps needed to make an object."
      ]
    ]
  },

  fix: {
    java:
      "class Main {\n" +
      "    public static void main(String[] args) {\n" +
      "        Instrument instrument = new Instrument();\n" +
      "        System.out.println(instrument.play());\n" +
      "    }\n" +
      "}\n" +
      "abstract class Instrument {\n" +
      "    abstract String sound();\n" +
      "    String play() { return sound(); }\n" +
      "}\n" +
      "class Drum extends Instrument {\n" +
      "    String sound() { return \"Boom\"; }\n" +
      "}"
  }
};
