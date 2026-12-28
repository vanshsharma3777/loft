import type { Challenge } from "../define";

export default {
  goal: "Read the waiting temperature from the sensor channel.",
  expected: "18",
  meaning: "The screen prints Idle.",
  cause: "The case listens to an empty channel.",
  hint: "Read from the channel that received 18.",
  steps: ["Read from the channel that received 18.","Replace \"<-backup\" with \"<-sensor\".","Run the program and compare the output."],
  avoid: "The case listens to an empty channel. Read from the channel that received 18.",
  broken: `package main
import "fmt"
func main() {
	sensor := make(chan int, 1)
	backup := make(chan int, 1)
	defer close(backup)
	sensor <- 18
	select {
	case value := <-backup:
		fmt.Println(value)
	default:
		fmt.Println("Idle")
	}
}`,
  fixed: `package main
import "fmt"
func main() {
	sensor := make(chan int, 1)
	backup := make(chan int, 1)
	defer close(backup)
	sensor <- 18
	select {
	case value := <-sensor:
		fmt.Println(value)
	default:
		fmt.Println("Idle")
	}
}`,
} satisfies Challenge;
