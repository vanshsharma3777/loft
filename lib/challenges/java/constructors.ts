import type { Challenge } from "../define";

export default {
  goal: "Create a plant with a height of 8 and print its height.",
  expected: "8",
  meaning: "The plant stays at height 0.",
  cause: "Both names refer to the input, so the field never gets a value.",
  hint: "Use this.height on the left to write to the plant.",
  steps: [
    "Use this.height on the left to write to the plant.",
    "Replace height = height; with this.height = height;",
    "Run the program and check the output."
  ],
  avoid: "When an input and a field have the same name, use this for the field.",
  broken: `class Main {
    public static void main(String[] args) {
        Plant plant = new Plant(8);
        System.out.println(plant.height);
    }
}
class Plant {
    int height;
    Plant(int height) {
        height = height;
    }
}`,
  fixed: `class Main {
    public static void main(String[] args) {
        Plant plant = new Plant(8);
        System.out.println(plant.height);
    }
}
class Plant {
    int height;
    Plant(int height) {
        this.height = height;
    }
}`
} satisfies Challenge;
