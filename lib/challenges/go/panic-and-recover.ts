import type { Challenge } from "../define";

export default {
  goal: "Catch a broken toy simulation and print Repair.",
  expected: "Repair",
  meaning: "The panic escapes.",
  cause: "The helper runs before the panic.",
  hint: "Schedule the helper to run on exit.",
  steps: ["Schedule the helper to run on exit.","Replace \"catch()\" with \"defer catch()\".","Run the program and compare the output."],
  avoid: "The helper runs before the panic. Schedule the helper to run on exit.",
  broken: `package main
import "fmt"
func catch() {
	if recover() != nil { fmt.Println("Repair") }
}
func main() {
	catch()
	panic("broken toy")
}`,
  fixed: `package main
import "fmt"
func catch() {
	if recover() != nil { fmt.Println("Repair") }
}
func main() {
	defer catch()
	panic("broken toy")
}`,
} satisfies Challenge;
