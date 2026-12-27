import type { Challenge } from "../define";

export default {
  goal: "A priority parcel should report Express when asked for its delivery speed.",
  expected: "Express",
  meaning: "The parcel reports Standard.",
  cause: "The child method takes a weight, so it cannot replace the parent method with no inputs.",
  hint: "Match the empty input list in Parcel.speed().",
  steps: [
    "Match the empty input list in Parcel.speed().",
    "Replace speed(int weight) with speed()",
    "Run the program and check the output."
  ],
  avoid: "Put @Override above the method to catch differences early.",
  broken: `class Main {
    public static void main(String[] args) {
        Parcel p = new Priority();
        System.out.println(p.speed());
    }
}
class Parcel { String speed() { return "Standard"; } }
class Priority extends Parcel {
    String speed(int weight) { return "Express"; }
}`,
  fixed: `class Main {
    public static void main(String[] args) {
        Parcel p = new Priority();
        System.out.println(p.speed());
    }
}
class Parcel { String speed() { return "Standard"; } }
class Priority extends Parcel {
    String speed() { return "Express"; }
}`
} satisfies Challenge;
