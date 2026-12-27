import type { Challenge } from "../define";

export default {
  goal: "Use the two-input fare method for a trip costing 12 with a 3 unit fee. Print the full fare.",
  expected: "15",
  meaning: "The fare leaves out the fee.",
  cause: "The call has one input, so Java picks the version that returns the price alone.",
  hint: "Pass both the price and the fee to fare.",
  steps: [
    "Pass both the price and the fee to fare.",
    "Replace fare(12) with fare(12, 3)",
    "Run the program and check the output."
  ],
  avoid: "Compare the inputs at the call with each method’s parameter list.",
  broken: `class Main {
    public static void main(String[] args) {
        System.out.println(fare(12));
    }
    static int fare(int price) { return price; }
    static int fare(int price, int fee) { return price + fee; }
}`,
  fixed: `class Main {
    public static void main(String[] args) {
        System.out.println(fare(12, 3));
    }
    static int fare(int price) { return price; }
    static int fare(int price, int fee) { return price + fee; }
}`
} satisfies Challenge;
