import type { Challenge } from "../define";

export default {
  goal: "A ranger shares a trail map with a reader. Rename Oak to Pine on the original map. Print the first trail through the reader.",
  expected: "Pine",
  meaning: "The reader still shows Oak.",
  cause: "The reader got a separate copy of the map. Changing the original cannot change that copy.",
  hint: "Look at the line that creates view. Does it share the map or make a new copy?",
  steps: [
    "Go copies the whole array when you assign it to view.",
    "Use &trails to point to the original array instead."
  ],
  avoid: "Decide whether the reader needs the latest values or a copy of the old ones.",
  broken: `package main
import "fmt"

func main() {
    trails := [2]string{"Oak", "Lake"}
    view := trails
    trails[0] = "Pine"
    fmt.Println(view[0])
}`,
  fixed: `package main
import "fmt"

func main() {
    trails := [2]string{"Oak", "Lake"}
    view := &trails
    trails[0] = "Pine"
    fmt.Println(view[0])
}`
} satisfies Challenge;
