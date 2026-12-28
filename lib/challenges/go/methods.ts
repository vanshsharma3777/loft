import type { Challenge } from "../define";

export default {
  goal: "Make a lamp remember that it was switched on.",
  expected: "true",
  meaning: "The lamp stays off.",
  cause: "The method changes a copy.",
  hint: "Let the receiver point to the lamp.",
  steps: ["Let the receiver point to the lamp.","Replace \"l Lamp\" with \"l *Lamp\".","Run the program and compare the output."],
  avoid: "The method changes a copy. Let the receiver point to the lamp.",
  broken: `package main
import "fmt"
type Lamp struct{ on bool }
func (l Lamp) Light() { l.on = true }
func main() {
	lamp := Lamp{}
	lamp.Light()
	fmt.Println(lamp.on)
}`,
  fixed: `package main
import "fmt"
type Lamp struct{ on bool }
func (l *Lamp) Light() { l.on = true }
func main() {
	lamp := Lamp{}
	lamp.Light()
	fmt.Println(lamp.on)
}`,
} satisfies Challenge;
