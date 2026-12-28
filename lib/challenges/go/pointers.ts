import type { Challenge } from "../define";

export default {
  goal: "Add one point to a score of four through a pointer.",
  expected: "5",
  meaning: "The call passes a number.",
  cause: "The function needs an address.",
  hint: "Pass the address of score.",
  steps: ["Pass the address of score.","Replace \"point(score)\" with \"point(&score)\".","Run the program and compare the output."],
  avoid: "The function needs an address. Pass the address of score.",
  broken: `package main
import "fmt"
func point(p *int) { *p += 1 }
func main() {
	score := 4
	point(score)
	fmt.Println(score)
}`,
  fixed: `package main
import "fmt"
func point(p *int) { *p += 1 }
func main() {
	score := 4
	point(&score)
	fmt.Println(score)
}`,
} satisfies Challenge;
