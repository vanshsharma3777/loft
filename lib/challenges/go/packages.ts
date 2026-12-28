import type { Challenge } from "../define";

export default {
  goal: "Use the math package to print the square root of 81.",
  expected: "9",
  meaning: "Go cannot find the function.",
  cause: "The package name is missing.",
  hint: "Put the imported package before the function.",
  steps: ["Put the imported package before the function.","Replace \"Sqrt(81)\" with \"math.Sqrt(81)\".","Run the program and compare the output."],
  avoid: "The package name is missing. Put the imported package before the function.",
  broken: `package main
import "fmt"
import "math"
func main() {
	fmt.Println(Sqrt(81))
}`,
  fixed: `package main
import "fmt"
import "math"
func main() {
	fmt.Println(math.Sqrt(81))
}`,
} satisfies Challenge;
