import type { Topic } from "../../content";

export const encapsulation: Topic = {
  guide: {
    category: "Program structure",

    tags: "Private fields,Methods,Encapsulation",

    description:
      "A vending machine has one can left. If someone presses the button twice, how can the machine keep its count from going below zero?",

    overview:
      "A class is a plan for an object, such as one vending machine. A field stores a value on the object. A method is a named action. Here the machine keeps the can count private and offers a sell action.",

    rule:
      "Put the check next to the change. Every sale must pass the same check before the machine subtracts a can.",

    use:
      "Keep a value private when some changes would break a rule. Stock can reach zero, but it cannot be negative.",

    avoid:
      "A machine label that never changes does not need a method for changing it. Give other code only the actions it needs.",

    why:
      "If every button changes the count directly, one button might forget to check it. Asking the machine to sell a can keeps that decision in one place.",

    how:
      "Start with one can. On each press, compare the count with zero. Subtract one only if a can is still there. Read the count without changing it.",

    mistakes:
      "A check of cans >= 0 includes zero. That would let an empty machine sell one more can. Test the last sale and the next press.",

    uses:
      "A ticket office can protect the number of free seats. A music player can keep its volume between its lowest and highest settings."
  },

  id: "encapsulation",
  title: "Encapsulation",

  realWorld:
    "A vending machine has one can left. If someone presses the button twice, how can the machine keep its count from going below zero?",

  idea:
    "Encapsulation means keeping data with the steps that control it. A private field can only be changed directly from inside its class.",

  bridge:
    "In Python, a leading underscore often asks readers to leave a field alone. Java checks the private rule when it checks your code.",

  predict: {
    question: "How many cans are left after two presses?",
    answer: "0"
  },

  expected: "0",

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
        "    Machine machine = new Machine();",
        "The word new makes one machine. Its cans field starts at one."
      ],
      [
        "    machine.sell();",
        "The dot asks this machine to run sell. It has a can, so the sale goes ahead."
      ],
      [
        "    machine.sell();",
        "Press the same button again. This time the check prevents another sale."
      ],
      [
        "    System.out.println(machine.left());",
        "Ask the machine how many cans remain. The print command displays the number it sends back."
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
        "class Machine {",
        "This class describes a vending machine. It keeps the stock and the rules for selling together."
      ],
      [
        "  private int cans = 1;",
        "Private means outside code cannot reach this field directly. The word int means a whole number, starting here at one."
      ],
      [
        "  void sell() {",
        "The method sell handles one press. It takes no inputs and sends no value back."
      ],
      [
        "    if (cans > 0) cans--;",
        "The sign > means greater than. If any cans remain, the two minus signs subtract one."
      ],
      [
        "  }",
        "This ends one attempt to sell. An empty machine keeps its count unchanged."
      ],
      [
        "  int left() { return cans; }",
        "The method left gives back a whole number. The word return sends the current count to the caller without changing it."
      ],
      [
        "}",
        "This closes Machine. The count stays under the control of its methods."
      ]
    ]
  },

  fix: {
    java:
      "class Main {\n" +
      "    public static void main(String[] args) {\n" +
      "        Lift lift = new Lift();\n" +
      "        lift.board();\n" +
      "        lift.board();\n" +
      "        lift.board();\n" +
      "        System.out.println(lift.count());\n" +
      "    }\n" +
      "}\n" +
      "class Lift {\n" +
      "    private int people;\n" +
      "    void board() {\n" +
      "        if (people <= 2) people++;\n" +
      "    }\n" +
      "    int count() { return people; }\n" +
      "}"
  }
};
