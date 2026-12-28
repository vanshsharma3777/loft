import type { Challenge } from "../define";

export default {
  goal: "A bus stops at Park, Lake and Mill in that order. Print the second stop.",
  expected: "Lake",
  meaning: "The board shows the third stop.",
  cause: "Index 2 points to the third item because the first index is 0.",
  hint: "Count the stops from zero and find the second one.",
  steps: ["Count the stops from zero and find the second one.","Replace stops[2] with stops[1].","Run the program and check that it prints Lake."],
  avoid: "Label each place before choosing an index.",
  broken: `class Main {
  public static void main(String[] args) {
    String[] stops = {"Park", "Lake", "Mill"};
    System.out.println(stops[2]);
  }
}`,
  fixed: `class Main {
  public static void main(String[] args) {
    String[] stops = {"Park", "Lake", "Mill"};
    System.out.println(stops[1]);
  }
}`
} satisfies Challenge;
