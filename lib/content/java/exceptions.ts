import type { Topic } from "../../content";

export const exceptions: Topic = {
  guide: {
    category: "Handling errors",

    tags: "Exceptions,try,catch,NumberFormatException",

    description:
      "A passenger types two instead of 2 at a ticket machine. How can the machine explain the problem and stay ready for the next passenger?",

    overview:
      "The machine receives text, even when the passenger types digits. It tries to turn that text into a whole number. Java raises an exception if the text cannot be read as a number. Raising means stopping that step and looking for code to handle the problem.",

    rule:
      "Put the step that may fail inside try. Use catch to name the problem you know how to handle. If that problem happens, Java runs the steps in catch.",

    use:
      "Use this when someone can type a value that a conversion may reject. A conversion changes a value from one kind to another.",

    avoid:
      "If the passenger enters zero, the conversion succeeds. Use an ordinary check to ask for a positive number. Catching a text error cannot enforce that rule.",

    why:
      "A long error report gives the passenger little help. A short message can tell them to use digits and try again.",

    how:
      "Follow the word two into the conversion. It fails, so Java skips the print step inside try and goes to catch. Replace two with 2 and run again to see the other path.",

    mistakes:
      "A catch for a different problem will miss this one. An empty catch hides the problem and leaves the passenger wondering what happened.",

    uses:
      "A form can explain an unreadable date. A file reader can tell someone when the file they chose no longer exists."
  },

  id: "exceptions",
  title: "Exceptions",

  realWorld:
    "A passenger types two instead of 2 at a ticket machine. How can the machine explain the problem and stay ready for the next passenger?",

  idea:
    "An exception is a signal that a step could not finish. Java can catch that signal and run a different set of steps.",

  bridge:
    "Python often uses try and except around int when reading a number. Java uses try and catch around Integer.parseInt for the same job.",

  predict: {
    question: "What message appears when the passenger enters the word two?",
    answer: "Use digits"
  },

  expected: "Use digits",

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
        "    String input = \"two\";",
        "String means text. The quotes keep the letters of the passenger’s answer together."
      ],
      [
        "    try {",
        "Start the steps that might fail. Java looks for a matching catch if one of them raises an exception."
      ],
      [
        "      int tickets = Integer.parseInt(input);",
        "The method Integer.parseInt tries to read a whole number from text. The letters in two cause a NumberFormatException, a signal that the text is not a valid whole number."
      ],
      [
        "      System.out.println(tickets);",
        "The print command would show the number after a successful conversion. Java skips this line when the conversion fails."
      ],
      [
        "    } catch (NumberFormatException error) {",
        "This ends try and names the problem to catch. The name error holds the details of that problem."
      ],
      [
        "      System.out.println(\"Use digits\");",
        "Show the passenger how to correct the entry. The quotes mark the words to print."
      ],
      [
        "    }",
        "This ends the steps for handling the problem. The program can continue after this brace."
      ],
      [
        "  }",
        "This brace ends main. Java has reached the end of the starting steps."
      ],
      [
        "}",
        "This brace closes Main. All its methods are now defined."
      ]
    ]
  },

  fix: {
    java:
      "class Main {\n" +
      "    public static void main(String[] args) {\n" +
      "        int guests = 0;\n" +
      "        try {\n" +
      "            System.out.println(12 / guests);\n" +
      "        } catch (NumberFormatException error) {\n" +
      "            System.out.println(\"No guests\");\n" +
      "        }\n" +
      "    }\n" +
      "}"
  }
};
