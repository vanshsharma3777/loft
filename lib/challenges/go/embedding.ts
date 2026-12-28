import type { Challenge } from "../define";

export default {
  goal: "Embed a speaker so the radio can call Play directly.",
  expected: "Music",
  meaning: "The radio has no direct Play method.",
  cause: "The speaker has a separate field name.",
  hint: "Use just the type name inside Radio.",
  steps: ["Use just the type name inside Radio.","Replace \"part Speaker\" with \"Speaker\".","Run the program and compare the output."],
  avoid: "The speaker has a separate field name. Use just the type name inside Radio.",
  broken: `package main
import "fmt"
type Speaker struct{}
func (Speaker) Play() { fmt.Println("Music") }
type Radio struct{ part Speaker }
func main() {
	radio := Radio{}
	radio.Play()
}`,
  fixed: `package main
import "fmt"
type Speaker struct{}
func (Speaker) Play() { fmt.Println("Music") }
type Radio struct{ Speaker }
func main() {
	radio := Radio{}
	radio.Play()
}`,
} satisfies Challenge;
