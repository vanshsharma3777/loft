import type { Challenge } from "../define";

export default {
  goal: "A background job prepares a weather report. Wait for it to finish and print Ready once.",
  expected: "Ready",
  meaning: "The screen shows a channel address instead of Ready.",
  cause: "A channel carries a message. Printing the channel itself does not take the message out.",
  hint: "Print the message inside report. Use the receive arrow to wait for it.",
  steps: [
    "Find the channel that carries the word Ready.",
    "Use <-report inside Println to receive the word."
  ],
  avoid: "Check that each job can finish before another job waits for it.",
  broken: `package main
import "fmt"

func main() {
    report := make(chan string)
    go func() {
        report <- "Ready"
    }()
    fmt.Println(report)
}`,
  fixed: `package main
import "fmt"

func main() {
    report := make(chan string)
    go func() {
        report <- "Ready"
    }()
    fmt.Println(<-report)
}`
} satisfies Challenge;
