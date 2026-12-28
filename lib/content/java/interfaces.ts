import type { Topic } from "../../content";

export const interfaces: Topic = {
  guide: {
    category: "Program structure",

    tags: "Interface,implements,Public methods",

    description:
      "A bakery wants to tell a customer that a cake is ready. How can it send the same notice through a phone today and another device later?",

    overview:
      "A class is a plan for making an object such as a phone. A method is a named action. The bakery needs one action called send. An interface lists that action and says what information it needs.",

    rule:
      "Use implements to make the promise. Supply a public method with the same name, inputs and kind of result. Public means other code can call it.",

    use:
      "Use an interface when different things can do the same job. A phone and a display board can both show a message even though they are different devices.",

    avoid:
      "If several devices also need the same stored details and setup steps, consider a shared class for those parts. This interface only describes how to send a notice.",

    why:
      "The bakery should be able to change devices without changing the cake order. It only needs to know that the chosen device can send text.",

    how:
      "Read the promise in Notifier first. Then find the matching method in Phone. The bakery sends two words to the phone, which adds a label and prints the message.",

    mistakes:
      "Leaving out public makes the method harder to reach than the interface allows. Changing the text input to a number also breaks the promise.",

    uses:
      "A checkout can accept any payment tool that offers a pay action. A drawing program can accept any shape that offers a draw action."
  },

  id: "interfaces",
  title: "Interfaces",

  realWorld:
    "A bakery wants to tell a customer that a cake is ready. How can it send the same notice through a phone today and another device later?",

  idea:
    "An interface names actions an object promises to support. A class that implements the interface supplies those actions.",

  bridge:
    "Python often calls a method by name without asking for a shared type. In Java, implements lets Java check the promise before the program runs.",

  predict: {
    question: "What full message does the phone display?",
    answer: "Phone: Cake ready"
  },

  expected: "Phone: Cake ready",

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
        "    Notifier notice = new Phone();",
        "The name notice can hold any object that meets the Notifier promise. The word new makes a phone for this order."
      ],
      [
        "    notice.send(\"Cake ready\");",
        "The dot calls send on the phone. The words in quotes are the message the bakery gives it."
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
        "interface Notifier {",
        "This interface describes what a notice device must do. Its name is Notifier."
      ],
      [
        "  void send(String message);",
        "String means text and void means no value comes back. The semicolon ends the promise without saying how to show the text."
      ],
      [
        "}",
        "This closes the interface. It asks for just one action."
      ],
      [
        "class Phone implements Notifier {",
        "The word implements says Phone accepts the promise. Java checks that the class provides send."
      ],
      [
        "  public void send(String message) {",
        "Public lets the bakery use this method. The input named message holds the text from the order."
      ],
      [
        "    System.out.println(\"Phone: \" + message);",
        "The plus sign joins the phone label to the message. The print command shows the result on one line."
      ],
      [
        "  }",
        "This ends the send method. It has shown the message and has no value to send back."
      ],
      [
        "}",
        "This closes Phone. A different device could keep the same promise in its own way."
      ]
    ]
  },

  fix: {
    java:
      "class Main {\n" +
      "    public static void main(String[] args) {\n" +
      "        Switchable lamp = new Lamp();\n" +
      "        lamp.turnOn();\n" +
      "    }\n" +
      "}\n" +
      "interface Switchable { void turnOn(); }\n" +
      "class Lamp implements Switchable {\n" +
      "    void turnOn() { System.out.println(\"On\"); }\n" +
      "}"
  }
};
