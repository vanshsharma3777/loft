import type { Challenge } from "../define";

export default {
  goal: "Let one worker stamp a letter. Wait for it to print Stamped.",
  expected: "Stamped",
  meaning: "The program stops while waiting.",
  cause: "The count includes a second job that never starts.",
  hint: "Count only the workers you start.",
  steps: ["Count only the workers you start.","Replace \"Add(2)\" with \"Add(1)\".","Run the program and compare the output."],
  avoid: "The count includes a second job that never starts. Count only the workers you start.",
  broken: `package main
import "fmt"
import "sync"
func main() {
	var jobs sync.WaitGroup
	jobs.Add(2)
	go func() {
		defer jobs.Done()
		fmt.Println("Stamped")
	}()
	jobs.Wait()
}`,
  fixed: `package main
import "fmt"
import "sync"
func main() {
	var jobs sync.WaitGroup
	jobs.Add(1)
	go func() {
		defer jobs.Done()
		fmt.Println("Stamped")
	}()
	jobs.Wait()
}`,
} satisfies Challenge;
