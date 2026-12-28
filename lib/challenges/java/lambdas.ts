import type { Challenge } from "../define";

export default {
  goal: "A game doubles the points from a bonus round. Run the rule on 6 and print the result.",
  expected: "12",
  meaning: "The program prints eight points.",
  cause: "The rule adds two instead of doubling the score.",
  hint: "Look at the calculation after the arrow.",
  steps: ["Look at the calculation after the arrow.","Replace score + 2 with score * 2.","Run the program and check that it prints 12."],
  avoid: "Try more than one input so doubling and adding give different results.",
  broken: `import java.util.function.Function;
class Main {
  public static void main(String[] args) {
    Function<Integer, Integer> bonus = score -> score + 2;
    System.out.println(bonus.apply(6));
  }
}`,
  fixed: `import java.util.function.Function;
class Main {
  public static void main(String[] args) {
    Function<Integer, Integer> bonus = score -> score * 2;
    System.out.println(bonus.apply(6));
  }
}`
} satisfies Challenge;
