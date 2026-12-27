import type { Challenge } from "../define";

export default {
  goal: "Make a lamp implement Switchable and print On when the switch is pressed.",
  expected: "On",
  meaning: "Java says the method has weaker access.",
  cause: "The interface promises a public action but the lamp method leaves out public.",
  hint: "Add public to turnOn inside Lamp.",
  steps: [
    "Add public to turnOn inside Lamp.",
    "Replace void turnOn() with public void turnOn()",
    "Run the program and check the output."
  ],
  avoid: "Compare both the method inputs and the access word with the interface.",
  broken: `class Main {
    public static void main(String[] args) {
        Switchable lamp = new Lamp();
        lamp.turnOn();
    }
}
interface Switchable { void turnOn(); }
class Lamp implements Switchable {
    void turnOn() { System.out.println("On"); }
}`,
  fixed: `class Main {
    public static void main(String[] args) {
        Switchable lamp = new Lamp();
        lamp.turnOn();
    }
}
interface Switchable { void turnOn(); }
class Lamp implements Switchable {
    public void turnOn() { System.out.println("On"); }
}`
} satisfies Challenge;
