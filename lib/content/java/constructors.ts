import type { Topic } from "../../content";

export const constructors: Topic = {
  guide: {
    category: "Program structure",

    tags: "Objects,Constructors,Fields,this",

    description:
      "Two passengers buy train tickets for different seats. How can each ticket remember its own seat from the moment you make it?",

    overview:
      "A class is a plan, like a blank train ticket. An object is one ticket made from that plan. Each ticket has a field, a place to keep its seat number. A constructor fills in that field when you make the ticket.",

    rule:
      "Give the constructor the same name as the class. Leave out the return type, the word that normally says what a method sends back.",

    use:
      "Ask for a seat when every ticket needs one. That way the caller, the code making the ticket, must supply a number.",

    avoid:
      "If the train has open seating, requiring a seat would force you to invent one. Ask only for details you really need.",

    why:
      "If you create a blank ticket and set its seat later, you can forget the second step. Taking the seat at creation keeps the two steps together.",

    how:
      "Follow the first number into Ticket. Inside the constructor, this means the ticket being made. Repeat with the second number and check which ticket the last line reads.",

    mistakes:
      "Writing seat = seat copies the input back to itself. Use this.seat on the left to store the number on the ticket. Adding void would turn the constructor into an ordinary method.",

    uses:
      "A cinema can put a row and seat on each booking. A library can give each new card a member number."
  },

  id: "constructors",
  title: "Constructors",

  realWorld:
    "Two passengers buy train tickets for different seats. How can each ticket remember its own seat from the moment you make it?",

  idea:
    "A constructor is a set of steps Java runs when it creates an object. It gives the object its starting values.",

  bridge:
    "Python uses __init__ to set up a new object. Java uses the class name for this step and writes this where Python uses self.",

  predict: {
    question: "Which seat number does the first ticket print after both tickets are made?",
    answer: "12"
  },

  expected: "12",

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
        "    Ticket first = new Ticket(12);",
        "The word new makes a Ticket object. Java passes 12 to its constructor and keeps the ticket under the name first."
      ],
      [
        "    Ticket second = new Ticket(19);",
        "Make another ticket for seat 19. The name second points to a different ticket, so the first seat stays the same."
      ],
      [
        "    System.out.println(first.seat);",
        "The dot reads the seat stored on first. System.out.println shows that number on the screen."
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
        "Ticket is the plan for each train ticket. The opening brace starts its details."
      ],
      [
        "  int seat;",
        "A field is a value kept inside an object. Here int means the seat is a whole number."
      ],
      [
        "  Ticket(int seat) {",
        "This constructor has the same name as the class. The input named seat receives the number inside the parentheses."
      ],
      [
        "    this.seat = seat;",
        "The word this means the ticket being made. The equals sign copies the input on the right into the field on the left."
      ],
      [
        "  }",
        "This ends the constructor. The new ticket now has a seat."
      ],
      [
        "}",
        "This ends the Ticket class. Every ticket made from this plan has its own seat field."
      ]
    ]
  },

  fix: {
    java:
      "class Main {\n" +
      "    public static void main(String[] args) {\n" +
      "        Plant plant = new Plant(8);\n" +
      "        System.out.println(plant.height);\n" +
      "    }\n" +
      "}\n" +
      "class Plant {\n" +
      "    int height;\n" +
      "    Plant(int height) {\n" +
      "        height = height;\n" +
      "    }\n" +
      "}"
  }
};
