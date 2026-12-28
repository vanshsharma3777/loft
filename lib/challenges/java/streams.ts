import type { Challenge } from "../define";

export default {
  goal: "A library charges a fee for each book kept more than 7 days. Count the late books.",
  expected: "2",
  meaning: "The program counts a book returned on time.",
  cause: "The test includes day seven, which is still allowed.",
  hint: "Check what happens to a book kept exactly seven days.",
  steps: ["Check what happens to a book kept exactly seven days.","Replace days >= 7 with days > 7.","Run the program and check that it prints 2."],
  avoid: "Always test a value exactly at the cutoff.",
  broken: `import java.util.List;
class Main {
  public static void main(String[] args) {
    List<Integer> loans = List.of(5, 7, 8, 10);
    long late = loans.stream().filter(days -> days >= 7).count();
    System.out.println(late);
  }
}`,
  fixed: `import java.util.List;
class Main {
  public static void main(String[] args) {
    List<Integer> loans = List.of(5, 7, 8, 10);
    long late = loans.stream().filter(days -> days > 7).count();
    System.out.println(late);
  }
}`
} satisfies Challenge;
