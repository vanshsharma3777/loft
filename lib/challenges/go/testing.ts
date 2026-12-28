import type { Challenge } from "../define";

export default {
  goal: "A child under six enters free. Correct the expected result for a six-year-old and print Pass.",
  expected: "Pass",
  meaning: "The check fails at six.",
  cause: "The test expects free entry at the wrong age.",
  hint: "Read the words under six carefully.",
  steps: ["Read the words under six carefully.","Replace \"want := true\" with \"want := false\".","Run the program and compare the output."],
  avoid: "The test expects free entry at the wrong age. Read the words under six carefully.",
  broken: `package main
import "fmt"
func childFree(age int) bool { return age < 6 }
func main() {
	want := true
	if childFree(6) == want {
		fmt.Println("Pass")
	} else {
		fmt.Println("Fail")
	}
}`,
  fixed: `package main
import "fmt"
func childFree(age int) bool { return age < 6 }
func main() {
	want := false
	if childFree(6) == want {
		fmt.Println("Pass")
	} else {
		fmt.Println("Fail")
	}
}`,
} satisfies Challenge;
