import type { Topic } from "../../content";

export const arrays: Topic = {
  guide: {
    category: "Basics",
    tags: "Arrays,Index,Length",
    description: "A weather station keeps three daily temperatures. How can it read the last day without counting the days by hand?",
    overview: "An array is a row of places for values of the same kind. Its size stays fixed. An index is the number of a place in that row. Java starts counting places at zero.",
    rule: "For a nonempty array, subtract one from its length to find the last index. Three values use the places 0, 1 and 2.",
    use: "Use an array when you know the number of places you need, such as seven readings for a week.",
    avoid: "If people can join a waiting list at any time, a list that can grow is easier to use.",
    why: "A name like day3 ties the code to three days. Reading the length lets the same steps work if you replace the readings with a week of data.",
    how: "Draw three boxes and label them 0, 1 and 2. Write a reading inside each box. Find the last label, then read the number inside that box.",
    mistakes: "Using the length itself takes you one place too far. An empty array has no last reading, so check that its length is above zero before you try this with unknown data.",
    uses: "A music player can store a fixed set of sound levels. A game can keep one score for each of four rounds.",
  },
  id: "arrays",
  title: "Arrays",
  realWorld: "A weather station keeps three daily temperatures. How can it read the last day without counting the days by hand?",
  idea: "For a nonempty array, subtract one from its length to find the last index. Three values use the places 0, 1 and 2.",
  bridge: "Python lists can grow, and Python lets you use -1 to read the last item. A Java array has a fixed size and needs a nonnegative index.",
  predict: { question: "What temperature does the station print for the last day?", answer: "23" },
  expected: "23",
  code: {
    java: [
      [
        "class Main {",
        "A class groups related code under one name. Main holds the starting steps of this program."
      ],
      [
        "  public static void main(String[] args) {",
        "Java starts in main. Public and static let Java call it directly, and void means it sends nothing back. String[] args holds any words supplied at startup."
      ],
      [
        "    int[] temperatures = {18, 21, 23};",
        "The word int means a whole number. The square brackets make this an array, and the braces hold its three readings."
      ],
      [
        "    int last = temperatures.length - 1;",
        "The dot reads the length, which is three. Subtract one because the first place is zero."
      ],
      [
        "    System.out.println(temperatures[last]);",
        "The square brackets choose the place stored in last. The print command shows the temperature at that place."
      ],
      [
        "  }",
        "This brace ends main. There are no more steps to run."
      ],
      [
        "}",
        "This closes the Main class. Its starting steps are complete."
      ],
    ],
  },
  fix: {
    java: `class Main {
  public static void main(String[] args) {
    String[] stops = {"Park", "Lake", "Mill"};
    System.out.println(stops[2]);
  }
}`,
  },
};
