import type { Challenge } from "../define";

export default {
  goal: "Print the number of guests when the text contains valid digits.",
  expected: "12",
  meaning: "The desk rejects valid input.",
  cause: "The error test is reversed.",
  hint: "A nil error means success.",
  steps: ["A nil error means success.","Replace \"err == nil\" with \"err != nil\".","Run the program and compare the output."],
  avoid: "The error test is reversed. A nil error means success.",
  broken: `package main
import "fmt"
import "strconv"
func main() {
	guests, err := strconv.Atoi("12")
	if err == nil {
		fmt.Println("Invalid")
		return
	}
	fmt.Println(guests)
}`,
  fixed: `package main
import "fmt"
import "strconv"
func main() {
	guests, err := strconv.Atoi("12")
	if err != nil {
		fmt.Println("Invalid")
		return
	}
	fmt.Println(guests)
}`,
} satisfies Challenge;
