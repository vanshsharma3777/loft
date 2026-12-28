import type { Challenge } from "../define";

export default {
  goal: "Cancel a download before checking its status.",
  expected: "Stopped",
  meaning: "The download still looks active.",
  cause: "The cancellation happens after the check.",
  hint: "Call cancel immediately.",
  steps: ["Call cancel immediately.","Replace \"defer cancel()\" with \"cancel()\".","Run the program and compare the output."],
  avoid: "The cancellation happens after the check. Call cancel immediately.",
  broken: `package main
import "fmt"
import "context"
func main() {
	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()
	if ctx.Err() != nil {
		fmt.Println("Stopped")
	} else {
		fmt.Println("Active")
	}
}`,
  fixed: `package main
import "fmt"
import "context"
func main() {
	ctx, cancel := context.WithCancel(context.Background())
	cancel()
	if ctx.Err() != nil {
		fmt.Println("Stopped")
	} else {
		fmt.Println("Active")
	}
}`,
} satisfies Challenge;
