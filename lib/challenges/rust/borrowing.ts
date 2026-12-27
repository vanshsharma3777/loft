import type { Challenge } from "../define";

export default {
  goal: "A ranger shares a trail map with a reader. Rename Oak to Pine on the original map. Print the first trail through the reader.",
  expected: "Pine",
  meaning: "Rust cannot change the map while the reader still needs it.",
  cause: "The reader borrows the list before the name changes and uses it afterwards.",
  hint: "The reader still needs the list. Finish renaming the trail before you create view.",
  steps: [
    "Move the line that sets Pine above the line that creates view.",
    "Borrow the updated list with &trails and print its first item."
  ],
  avoid: "Finish your edits before lending the list to a reader.",
  broken: `fn main() {
    let mut trails = ["Oak", "Lake"];
    let view = &trails;
    trails[0] = "Pine";
    println!("{}", view[0]);
}`,
  fixed: `fn main() {
    let mut trails = ["Oak", "Lake"];
    trails[0] = "Pine";
    let view = &trails;
    println!("{}", view[0]);
}`
} satisfies Challenge;
