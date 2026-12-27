import type { Challenge } from "../define";

export default {
  goal: "A lift holds two people. Try to board three and print the number inside.",
  expected: "2",
  meaning: "Three people enter a two-person lift.",
  cause: "The check still allows boarding when two people are already inside.",
  hint: "Check that people is strictly below 2 before adding one.",
  steps: [
    "Check that people is strictly below 2 before adding one.",
    "Replace people <= 2 with people < 2",
    "Run the program and check the output."
  ],
  avoid: "Test a full lift as well as an empty one.",
  broken: `class Main {
    public static void main(String[] args) {
        Lift lift = new Lift();
        lift.board();
        lift.board();
        lift.board();
        System.out.println(lift.count());
    }
}
class Lift {
    private int people;
    void board() {
        if (people <= 2) people++;
    }
    int count() { return people; }
}`,
  fixed: `class Main {
    public static void main(String[] args) {
        Lift lift = new Lift();
        lift.board();
        lift.board();
        lift.board();
        System.out.println(lift.count());
    }
}
class Lift {
    private int people;
    void board() {
        if (people < 2) people++;
    }
    int count() { return people; }
}`
} satisfies Challenge;
