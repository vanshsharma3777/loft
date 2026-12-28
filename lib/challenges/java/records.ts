import type { Challenge } from "../define";

export default {
  goal: "A parcel record stores its width and height. Print its height in centimeters.",
  expected: "9",
  meaning: "The program prints the width.",
  cause: "The two reading methods both give whole numbers, so Java accepts either one.",
  hint: "Choose the component that measures how tall the parcel is.",
  steps: ["Choose the component that measures how tall the parcel is.","Replace box.width() with box.height().","Run the program and check that it prints 9."],
  avoid: "Give components clear names and check which one the caller needs.",
  broken: `class Main {
  public static void main(String[] args) {
    Size box = new Size(6, 9);
    System.out.println(box.width());
  }
}
record Size(int width, int height) {}`,
  fixed: `class Main {
  public static void main(String[] args) {
    Size box = new Size(6, 9);
    System.out.println(box.height());
  }
}
record Size(int width, int height) {}`
} satisfies Challenge;
