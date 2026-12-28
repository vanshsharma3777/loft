import type { Topic } from "../../content";

export const streams: Topic = {
  guide: {
    category: "Advanced",
    tags: "Stream,Filter,Count",
    description: "A coach has four race times in seconds. How many runners finished in under 60 seconds?",
    overview: "A stream lets you work through values in a series of steps. A filter is a test that keeps only the values you want. A final step such as count asks Java to do the work and give you a result.",
    rule: "Start with a source of values, add the steps you need, then ask for a result. A stream can only be used once.",
    use: "Use a stream when you can say the job in a few steps, like keep the fast times and count them.",
    avoid: "A loop is often clearer when each turn changes many things or depends on what happened during the last turn.",
    why: "The coach wants the number of qualifying runners, not a new list of times. Filtering and counting answers that question without changing the original scores.",
    how: "Read the times one by one. The filter keeps 58, skips 60 and 65, and keeps 54. Count adds one for each time that gets through.",
    mistakes: "Under 60 means less than 60. A test that also accepts 60 changes the answer. If you want another count, start a fresh stream from the list.",
    uses: "A library can count overdue books. A delivery team can count orders that arrived before a deadline.",
  },
  id: "streams",
  title: "Streams",
  realWorld: "A coach has four race times in seconds. How many runners finished in under 60 seconds?",
  idea: "Start with a source of values, add the steps you need, then ask for a result. A stream can only be used once.",
  bridge: "Python can count matches with sum(1 for t in times if t < 60). Java uses filter to keep the matches and count to total them.",
  predict: { question: "How many race times are strictly under 60 seconds?", answer: "2" },
  expected: "2",
  code: {
    java: [
      [
        "import java.util.List;",
        "This import gives us the short name List. A list keeps its items in order."
      ],
      [
        "class Main {",
        "A class groups related code under one name. Main holds the starting steps of this program."
      ],
      [
        "  public static void main(String[] args) {",
        "Java starts in main. Public and static let Java call it directly, and void means it sends nothing back. String[] args holds any words supplied at startup."
      ],
      [
        "    List<Integer> times = List.of(58, 60, 65, 54);",
        "List.of makes a list from the four times. Integer means each time is a whole number."
      ],
      [
        "    long fast = times.stream()",
        "The method stream prepares to read the list. The word long holds a whole number that can be larger than an int."
      ],
      [
        "        .filter(t -> t < 60)",
        "The arrow gives a test for one time named t. Only times below 60 pass the filter."
      ],
      [
        "        .count();",
        "Count asks Java to run the steps and total the matches. The semicolon ends the instruction that began with long."
      ],
      [
        "    System.out.println(fast);",
        "Show how many runners qualified. The original list still holds all four times."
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
    java: `import java.util.List;
class Main {
  public static void main(String[] args) {
    List<Integer> loans = List.of(5, 7, 8, 10);
    long late = loans.stream().filter(days -> days >= 7).count();
    System.out.println(late);
  }
}`,
  },
};
