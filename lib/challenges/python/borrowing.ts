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
  broken: `trails = ["Oak", "Lake"]
view = trails.copy()
trails[0] = "Pine"
print(view[0])`,
  fixed: `trails = ["Oak", "Lake"]
view = trails
trails[0] = "Pine"
print(view[0])`
} satisfies Challenge;
