import type { Challenge } from "../define";

export default {
  goal: "Calculate the entry fee for a child visitor using the visitor passed to cost.",
  expected: "3",
  meaning: "The child pays the adult fee of 10.",
  cause: "Creating a fresh Visitor ignores the Child sent to cost.",
  hint: "Call price on the input v.",
  steps: [
    "Call price on the input v.",
    "Replace new Visitor().price() with v.price()",
    "Run the program and check the output."
  ],
  avoid: "Follow the object from the call into the method before creating another one.",
  broken: `class Main {
    public static void main(String[] args) {
        System.out.println(cost(new Child()));
    }
    static int cost(Visitor v) {
        return new Visitor().price();
    }
}
class Visitor { int price() { return 10; } }
class Child extends Visitor {
    @Override int price() { return 3; }
}`,
  fixed: `class Main {
    public static void main(String[] args) {
        System.out.println(cost(new Child()));
    }
    static int cost(Visitor v) {
        return v.price();
    }
}
class Visitor { int price() { return 10; } }
class Child extends Visitor {
    @Override int price() { return 3; }
}`
} satisfies Challenge;
