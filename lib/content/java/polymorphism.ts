import type { Topic } from "../../content";

export const polymorphism: Topic = {
  guide: {
    category: "Program structure",

    tags: "Objects,Overriding,Polymorphism",

    description:
      "One customer collects an order and another wants a courier. How can the same checkout step find both delivery fees?",

    overview:
      "A class describes a kind of object. A method is an action that object can perform. Pickup and Courier are two kinds of Delivery. Both answer the same question about a fee, but each has its own answer.",

    rule:
      "Let checkout accept the shared type, the kind of object it can work with. Ask the object it receives for its fee.",

    use:
      "Use this when several choices support the same action. You can add a new delivery choice without editing checkout.",

    avoid:
      "For one fixed fee, a single number is enough. Separate classes help once choices have different rules.",

    why:
      "Checking every delivery name inside checkout makes it longer each time you add a choice. Giving each choice its own rule keeps checkout small.",

    how:
      "Pass Pickup to checkout and follow the fee request into Pickup. Repeat with Courier. Java picks a method from the actual object each time, even though both calls use the name option.",

    mistakes:
      "Creating a new Delivery inside checkout loses the customer’s choice. Ask option for the fee instead. Changing the method inputs would also break the match.",

    uses:
      "A map can ask each route for its travel time. A walking route and a bus route can use different calculations."
  },

  id: "polymorphism",
  title: "Polymorphism",

  realWorld:
    "One customer collects an order and another wants a courier. How can the same checkout step find both delivery fees?",

  idea:
    "Polymorphism means one request can get different results from different kinds of objects. Java runs the method on the object it receives.",

  bridge:
    "Python can ask any object with a fee method for a price. This Java method names Delivery as the common type it accepts.",

  predict: {
    question: "What total fee is printed for one pickup and one courier order?",
    answer: "8"
  },

  expected: "8",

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
        "    int first = checkout(new Pickup());",
        "The word new makes a pickup choice. Checkout asks for its fee and stores the whole number in first."
      ],
      [
        "    int second = checkout(new Courier());",
        "This time the same method receives a courier choice. Its fee goes into second."
      ],
      [
        "    System.out.println(first + second);",
        "Add the two fees with the plus sign. The print command shows the total."
      ],
      [
        "  }",
        "This brace ends main. Java has reached the end of the starting steps."
      ],
      [
        "  static int checkout(Delivery option) {",
        "This method takes one delivery choice called option. Static means main can call it without making a Main object."
      ],
      [
        "    return option.fee();",
        "Ask the choice for its own fee. Return sends that number back to the line that called checkout."
      ],
      [
        "  }",
        "This ends checkout. It never needs to test the name of the delivery choice."
      ],
      [
        "}",
        "This brace closes Main. All its methods are now defined."
      ],
      [
        "class Delivery {",
        "This class gives all delivery choices a common type. Checkout can accept any of them."
      ],
      [
        "  int fee() { return 5; }",
        "The word int means a whole number. A plain delivery sends back the standard fee of five."
      ],
      [
        "}",
        "This closes Delivery. More specific choices can replace its fee rule."
      ],
      [
        "class Pickup extends Delivery {",
        "The word extends makes Pickup a kind of Delivery. Customers collect these orders themselves."
      ],
      [
        "  @Override int fee() { return 0; }",
        "The note @Override asks Java to check that this replaces the original method. Pickup sends back zero because there is no delivery charge."
      ],
      [
        "}",
        "This closes Pickup. Its free collection rule belongs to this choice."
      ],
      [
        "class Courier extends Delivery {",
        "Courier is another kind of Delivery. A driver takes the order to the customer."
      ],
      [
        "  @Override int fee() { return 8; }",
        "This version replaces the same method for a courier. It sends back the driver’s fee of eight."
      ],
      [
        "}",
        "This closes Courier. Checkout can now use either choice in the same way."
      ]
    ]
  },

  fix: {
    java:
      "class Main {\n" +
      "    public static void main(String[] args) {\n" +
      "        System.out.println(cost(new Child()));\n" +
      "    }\n" +
      "    static int cost(Visitor v) {\n" +
      "        return new Visitor().price();\n" +
      "    }\n" +
      "}\n" +
      "class Visitor { int price() { return 10; } }\n" +
      "class Child extends Visitor {\n" +
      "    @Override int price() { return 3; }\n" +
      "}"
  }
};
