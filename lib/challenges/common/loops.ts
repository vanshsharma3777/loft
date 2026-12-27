import { challenge } from "../define";

export default challenge(
    "A player earns 2 stars on each of 4 turns. Print the total stars.", "8",
    {
      "meaning": "The player ends up with only 2 stars.",
      "cause": "Each turn replaces the old score with 2. Earlier turns disappear.",
      "hint": "Trace turn two. Does the new score include the first two stars?",
      "steps": [
        "Keep the starting score at zero outside the loop.",
        "Change = to += inside the loop so each turn adds two stars."
      ],
      "avoid": "Write down the score after each turn. It should grow each time."
    }, {
      python: [`stars = 0
for turn in range(4):
    stars = 2
print(stars)`, "stars = 2", "stars += 2"],
      go: [`package main
import "fmt"

func main() {
    stars := 0
    for turn := 0; turn < 4; turn++ {
        stars = 2
    }
    fmt.Println(stars)
}`, "stars = 2", "stars += 2"],
      rust: [`fn main() {
    let mut stars = 0;
    for _turn in 0..4 {
        stars = 2;
    }
    println!("{}", stars);
}`, "stars = 2", "stars += 2"],
      java: [`class Main {
    public static void main(String[] args) {
        int stars = 0;
        for (int turn = 0; turn < 4; turn++) {
            stars = 2;
        }
        System.out.println(stars);
    }
}`, "stars = 2", "stars += 2"],
    });
