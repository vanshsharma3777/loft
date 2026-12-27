import type { Challenge } from "../define";

export default {
  goal: "A ranger shares a trail map with a reader. Rename Oak to Pine on the original map. Print the first trail through the reader.",
  expected: "Pine",
  meaning: "The reader still shows Oak.",
  cause: "The reader got a separate copy of the map. Changing the original cannot change that copy.",
  hint: "Look at the line that creates view. Does it share the map or make a new copy?",
  steps: [
    "Find where view gets a copy of trails.",
    "Let view refer to the same list so it sees the new name."
  ],
  avoid: "Decide whether the reader needs the latest values or a copy of the old ones.",
  broken: `class Main {
    public static void main(String[] args) {
        String[] trails = {"Oak", "Lake"};
        String[] view = trails.clone();
        trails[0] = "Pine";
        System.out.println(view[0]);
    }
}`,
  fixed: `class Main {
    public static void main(String[] args) {
        String[] trails = {"Oak", "Lake"};
        String[] view = trails;
        trails[0] = "Pine";
        System.out.println(view[0]);
    }
}`
} satisfies Challenge;
