import type { Topic } from "../../content";

export const methodOverriding: Topic = {
  guide: {
    category: "Program structure",

    tags: "Inheritance,Overriding,@Override",

    description:
      "A doorbell button should play a soft chime in a nursery. How can you change the sound while keeping the same button code?",

    overview:
      "A class describes a kind of object. The parent class Bell defines a method, or named action, called ring. NurseryBell is a child class, a more specific kind of bell. It inherits ring and supplies a quieter version.",

    rule:
      "Keep the same method name and inputs. Add @Override so Java checks that the method really replaces one from the parent.",

    use:
      "Use overriding when the same action should work differently for one kind of object. Every bell can ring, but the sound may vary.",

    avoid:
      "If the only difference is a piece of text chosen by a user, storing the sound in a field may be simpler. A field is a value kept on an object.",

    why:
      "The button only needs to know how to ask a bell to ring. It never has to check which room the bell belongs to.",

    how:
      "The variable, a name holding a value, accepts any Bell. It holds a NurseryBell here. When the button calls ring, Java runs the version on that actual object.",

    mistakes:
      "Adding a volume input creates a different method. A call with no inputs would still use the old sound. The @Override check catches this mistake.",

    uses:
      "A phone can replace a regular alert with a vibration. A printer can replace a standard print action with a quieter one."
  },

  id: "method-overriding",
  title: "Method overriding",

  realWorld:
    "A doorbell button should play a soft chime in a nursery. How can you change the sound while keeping the same button code?",

  idea:
    "Overriding means giving an inherited method a new set of steps. A child class can change what happens when someone calls that method.",

  bridge:
    "Python also lets a child define a method with the same name. In Java, @Override asks the compiler, the tool that checks your code, to verify the match.",

  predict: {
    question: "Which word appears when the nursery bell rings?",
    answer: "Chime"
  },

  expected: "Chime",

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
        "    Bell button = new NurseryBell();",
        "The name button can hold any Bell. The word new makes a NurseryBell for it to hold."
      ],
      [
        "    System.out.println(button.ring());",
        "The dot calls ring on the actual bell. The print command shows the word it sends back."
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
        "class Bell {",
        "Bell is the parent class. It gives ordinary bells a sound."
      ],
      [
        "  String ring() { return \"Ding\"; }",
        "String means text. The word return sends Ding back when an ordinary bell rings."
      ],
      [
        "}",
        "This closes Bell. Its ring method takes no inputs."
      ],
      [
        "class NurseryBell extends Bell {",
        "The word extends makes NurseryBell a kind of Bell. It can change how ring works."
      ],
      [
        "  @Override",
        "This note asks Java to check the next method. Its name and inputs must match the inherited action."
      ],
      [
        "  String ring() { return \"Chime\"; }",
        "This version still takes no inputs and sends back text. It chooses Chime for the nursery."
      ],
      [
        "}",
        "This closes NurseryBell. Ordinary bells keep their original sound."
      ]
    ]
  },

  fix: {
    java:
      "class Main {\n" +
      "    public static void main(String[] args) {\n" +
      "        Parcel p = new Priority();\n" +
      "        System.out.println(p.speed());\n" +
      "    }\n" +
      "}\n" +
      "class Parcel { String speed() { return \"Standard\"; } }\n" +
      "class Priority extends Parcel {\n" +
      "    String speed(int weight) { return \"Express\"; }\n" +
      "}"
  }
};
