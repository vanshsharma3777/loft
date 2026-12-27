import type { Challenge } from "../define";

export default {
  goal: "A puppy inherits a collar number from Pet. Print the original collar number.",
  expected: "42",
  meaning: "The puppy shows collar 0.",
  cause: "The extra field hides the collar defined in Pet.",
  hint: "Remove the second collar field from Puppy.",
  steps: [
    "Remove the second collar field from Puppy.",
    "Replace int collar = 0; with // Use the collar from Pet.",
    "Run the program and check the output."
  ],
  avoid: "Check which fields the parent already supplies.",
  broken: `class Main {
    public static void main(String[] args) {
        Puppy p = new Puppy();
        System.out.println(p.collar);
    }
}
class Pet { int collar = 42; }
class Puppy extends Pet {
    int collar = 0;
}`,
  fixed: `class Main {
    public static void main(String[] args) {
        Puppy p = new Puppy();
        System.out.println(p.collar);
    }
}
class Pet { int collar = 42; }
class Puppy extends Pet {
    // Use the collar from Pet.
}`
} satisfies Challenge;
