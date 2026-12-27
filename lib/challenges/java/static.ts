import type { Challenge } from "../define";

export default {
  goal: "Two runners finish a race. Print the total number of finishers.",
  expected: "2",
  meaning: "The second runner reports only one finisher.",
  cause: "Each runner increments a different counter.",
  hint: "Put finished on the class so both calls update the same count.",
  steps: [
    "Put finished on the class so both calls update the same count.",
    "Replace int finished = 0; with static int finished = 0;",
    "Run the program and check the output."
  ],
  avoid: "Decide whether a number describes one runner or the whole race.",
  broken: `class Main {
    public static void main(String[] args) {
        Runner a = new Runner();
        Runner b = new Runner();
        a.finish();
        b.finish();
        System.out.println(b.finished);
    }
}
class Runner {
    int finished = 0;
    void finish() { finished++; }
}`,
  fixed: `class Main {
    public static void main(String[] args) {
        Runner a = new Runner();
        Runner b = new Runner();
        a.finish();
        b.finish();
        System.out.println(b.finished);
    }
}
class Runner {
    static int finished = 0;
    void finish() { finished++; }
}`
} satisfies Challenge;
