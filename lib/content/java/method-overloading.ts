import type { Topic } from "../../content";

export const methodOverloading: Topic = {
  guide: {
    category: "Program structure",

    tags: "Methods,Inputs,Overloading",

    description:
      "A tiler measures square and rectangular floors. Can the same command find the area when the tiler gives one length or two?",

    overview:
      "Area means how much space a flat shape covers. For a square, multiply one side by itself. For a rectangle, multiply width by height. Both jobs find area, so we can give them the same method name.",

    rule:
      "A method is a named set of steps. Overloaded methods must differ in how many inputs they take or in the kinds of inputs they accept.",

    use:
      "Use one name when both versions answer the same question. A square needs one measurement and a rectangle needs two.",

    avoid:
      "If one calculation finds floor area and another finds the cost of tiles, give them different names. A reader should know which answer to expect.",

    why:
      "One clear name lets the tiler ask for area without looking up two commands. Java can tell which one fits before the program starts.",

    how:
      "Count the numbers inside each pair of parentheses. Match each call, or request to run a method, to the matching definition. Add the two areas to find the total floor space.",

    mistakes:
      "Changing only the name of an input does not make a new version. Changing only the kind of result does not work either. Java needs different inputs to choose between the two.",

    uses:
      "A drawing tool can draw a circle from a radius alone or from a radius and a center point. A radius is the distance from the center to the edge."
  },

  id: "method-overloading",
  title: "Method overloading",

  realWorld:
    "A tiler measures square and rectangular floors. Can the same command find the area when the tiler gives one length or two?",

  idea:
    "Overloading gives several methods the same name. Java uses the inputs to choose which set of steps to run.",

  bridge:
    "Defining a second function with the same name in Python usually replaces the first. Java keeps both methods when their input lists differ.",

  predict: {
    question: "What total area is printed for a square of side 3 and a rectangle measuring 4 by 2?",
    answer: "17"
  },

  expected: "17",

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
        "    int square = area(3);",
        "The word int stores a whole number. One input selects the square method, so square gets 3 times 3."
      ],
      [
        "    int rectangle = area(4, 2);",
        "The comma separates two inputs. Java picks the version that multiplies width by height."
      ],
      [
        "    System.out.println(square + rectangle);",
        "The plus sign adds both areas. The print command shows the total in square units."
      ],
      [
        "  }",
        "This brace ends main. Java has reached the end of the starting steps."
      ],
      [
        "  static int area(int side) {",
        "This version takes one whole number called side. Static lets main use it without making an object."
      ],
      [
        "    return side * side;",
        "The star means multiply. Return sends the square area back to the line that asked for it."
      ],
      [
        "  }",
        "This closes the one-input method. Its steps apply to a square."
      ],
      [
        "  static int area(int width, int height) {",
        "This version has the same name. Two whole numbers give it the width and height."
      ],
      [
        "    return width * height;",
        "Multiply the two different measurements. Return sends the rectangle area back."
      ],
      [
        "  }",
        "This closes the two-input method. Both versions are now part of Main."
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
      "        System.out.println(fare(12));\n" +
      "    }\n" +
      "    static int fare(int price) { return price; }\n" +
      "    static int fare(int price, int fee) { return price + fee; }\n" +
      "}"
  }
};
