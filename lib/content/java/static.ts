import type { Topic } from "../../content";

export const staticMembers: Topic = {
  guide: {
    category: "Program structure",

    tags: "Static fields,Shared count,Ticket numbers",

    description:
      "A help desk hands out numbered tickets. How can the next visitor get a new number without changing the number on the first ticket?",

    overview:
      "Think of a class as the plan for a ticket and an object as one printed ticket. A field is a place to store a value. The desk needs one shared count, but each ticket needs its own printed number.",

    rule:
      "Use static for the count shared by every ticket. Leave it off the number that belongs to just one ticket.",

    use:
      "Use a shared field to count tickets issued by one running program. Use the class name to read that shared value from outside.",

    avoid:
      "Do not use a simple shared count for separate desks that need separate queues. Give each desk its own count instead.",

    why:
      "If each ticket started a fresh count at zero, every visitor would get the same number. A shared count remembers the previous visitor.",

    how:
      "Start the count at zero. The constructor, the steps that run when a ticket is made, adds one and copies the count. Make a second ticket and watch which values change.",

    mistakes:
      "Making number static too would change the number seen through the first ticket. A copy of a whole number stays the same when the original count changes.",

    uses:
      "A game can count all the rounds played while keeping each round’s score separate. The count lasts only while this program runs."
  },

  id: "static",
  title: "Static",

  realWorld:
    "A help desk hands out numbered tickets. How can the next visitor get a new number without changing the number on the first ticket?",

  idea:
    "A static field belongs to the class. All objects made from that class share it.",

  bridge:
    "Python can keep a shared value on a class. Java marks that field with static and declares its type, the kind of value it holds.",

  predict: {
    question: "What number is printed on the second ticket?",
    answer: "2"
  },

  expected: "2",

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
        "    Ticket first = new Ticket();",
        "The word new creates the first ticket. Its constructor adds one to the shared count."
      ],
      [
        "    Ticket second = new Ticket();",
        "Create a separate ticket using the same class. Its constructor continues from the existing count."
      ],
      [
        "    System.out.println(second.number);",
        "The dot reads the number kept by second. The print command shows that copy on the screen."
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
        "class Ticket {",
        "This class describes all tickets. It has space for one shared count and a separate number per ticket."
      ],
      [
        "  static int count = 0;",
        "The word static gives the whole class one count. The word int means a whole number, which starts here at zero."
      ],
      [
        "  int number;",
        "Each ticket has its own number because this field has no static word. Java starts this whole number at zero."
      ],
      [
        "  Ticket() {",
        "This constructor runs once for each new ticket. The empty parentheses mean it needs no input."
      ],
      [
        "    count++;",
        "The two plus signs add one. Both tickets change the same count."
      ],
      [
        "    number = count;",
        "Copy the current count into this ticket. Later changes to count leave this copy alone."
      ],
      [
        "  }",
        "This ends the constructor. The ticket now has its number."
      ],
      [
        "}",
        "This closes the class. The next ticket will use the same shared count."
      ]
    ]
  },

  fix: {
    java:
      "class Main {\n" +
      "    public static void main(String[] args) {\n" +
      "        Runner a = new Runner();\n" +
      "        Runner b = new Runner();\n" +
      "        a.finish();\n" +
      "        b.finish();\n" +
      "        System.out.println(b.finished);\n" +
      "    }\n" +
      "}\n" +
      "class Runner {\n" +
      "    int finished = 0;\n" +
      "    void finish() { finished++; }\n" +
      "}"
  }
};
