import type { Challenge } from "../define";

export default {
  goal: "Print the receipt before the goodbye message.",
  expected: "Receipt\nGoodbye",
  meaning: "Goodbye appears too early.",
  cause: "Both calls run immediately.",
  hint: "Schedule the first call for the end.",
  steps: ["Schedule the first call for the end.","Replace \"fmt.Println(\\\"Goodbye\\\")\" with \"defer fmt.Println(\\\"Goodbye\\\")\".","Run the program and compare the output."],
  avoid: "Both calls run immediately. Schedule the first call for the end.",
  broken: `package main
import "fmt"
func main() {
	fmt.Println("Goodbye")
	fmt.Println("Receipt")
}`,
  fixed: `package main
import "fmt"
func main() {
	defer fmt.Println("Goodbye")
	fmt.Println("Receipt")
}`,
} satisfies Challenge;
