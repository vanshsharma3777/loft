import type { Topic } from "../../content";

export const inheritance: Topic = {
  guide: {
    category: "Program structure",

    tags: "Parent class,Child class,extends",

    description:
      "A delivery van needs the same distance counter as a car. How can the van use the counter without copying the driving rules?",

    overview:
      "A class is a plan for making objects. Vehicle is the parent class, the plan with the shared steps. Van is a child class, a more specific plan. A van is a vehicle, so it can use the driving steps already in Vehicle.",

    rule:
      "Use extends when every child is also a kind of the parent. Each van still keeps its own distance.",

    use:
      "Put the shared distance field, a stored value, in Vehicle. Put drive there too so a van and a car can both use that method, or named action.",

    avoid:
      "A van has a driver, but a van is not a driver. Store the driver as a separate object instead of making Van extend Driver.",

    why:
      "If every vehicle had its own copy of the driving code, a correction could miss one of them. One shared method keeps the distance rule consistent.",

    how:
      "Make a van. Java finds drive in Vehicle when the van receives a trip. Both trips change the same distance field on that van.",

    mistakes:
      "Adding another miles field to Van hides the original field. The drive method would still change the one in Vehicle. Keep just one distance field.",

    uses:
      "A library can give books and magazines a shared loan date. Both can inherit a renewal method from a library item class."
  },

  id: "inheritance",
  title: "Inheritance",

  realWorld:
    "A delivery van needs the same distance counter as a car. How can the van use the counter without copying the driving rules?",

  idea:
    "Inheritance lets a class use fields and methods from another class. Java uses extends to show that one kind is a more specific kind of another.",

  bridge:
    "Python writes the parent in parentheses after the child name. Java writes extends followed by the parent name.",

  predict: {
    question: "How many miles does the van show after both trips?",
    answer: "11"
  },

  expected: "11",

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
        "    Van van = new Van();",
        "The word new makes a van. It starts with the distance field defined by Vehicle."
      ],
      [
        "    van.drive(7);",
        "The dot asks the van to run drive. Java finds that method in Vehicle and adds seven miles."
      ],
      [
        "    van.drive(4);",
        "Send another trip to the same van. This adds four miles to the earlier distance."
      ],
      [
        "    System.out.println(van.miles);",
        "Read the miles stored on this van. The print command shows the total."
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
        "class Vehicle {",
        "This is the parent class. It describes distance tracking for vehicles."
      ],
      [
        "  int miles = 0;",
        "The word int means a whole number. Each vehicle starts with zero miles."
      ],
      [
        "  void drive(int distance) {",
        "The method drive receives a whole number called distance. It changes the vehicle and sends no value back."
      ],
      [
        "    miles += distance;",
        "The sign += adds the trip to the old number. It stores the new total in miles."
      ],
      [
        "  }",
        "This ends drive. The total stays on the vehicle for its next trip."
      ],
      [
        "}",
        "This closes Vehicle. Its driving steps are ready for a child class to use."
      ],
      [
        "class Van extends Vehicle {",
        "The word extends makes Van a child of Vehicle. A van can use miles and drive from its parent."
      ],
      [
        "}",
        "This ends Van. The empty body means it needs no extra steps yet."
      ]
    ]
  },

  fix: {
    java:
      "class Main {\n" +
      "    public static void main(String[] args) {\n" +
      "        Puppy p = new Puppy();\n" +
      "        System.out.println(p.collar);\n" +
      "    }\n" +
      "}\n" +
      "class Pet { int collar = 42; }\n" +
      "class Puppy extends Pet {\n" +
      "    int collar = 0;\n" +
      "}"
  }
};
