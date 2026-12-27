import { challenge } from "../define";

export default challenge(
    "A staircase has rows of 1, 2, 3 and 4 bricks. Use the smaller staircase to count all the bricks.", "10",
    {
      "meaning": "The program counts one extra brick.",
      "cause": "The stopping rule gives one brick to a staircase with no rows. Every later answer includes that extra brick.",
      "hint": "Think about the smallest staircase. How many bricks are in zero rows?",
      "steps": [
        "Find the line that handles zero rows.",
        "Return 0 there. Leave the step that adds the next row alone."
      ],
      "avoid": "Check the result for zero rows and one row before trying four."
    }, {
      python: [`def bricks(rows):
    if rows == 0:
        return 1
    return rows + bricks(rows - 1)

print(bricks(4))`, "return 1", "return 0"],
      go: [`package main
import "fmt"

func bricks(rows int) int {
    if rows == 0 { return 1 }
    return rows + bricks(rows - 1)
}

func main() {
    fmt.Println(bricks(4))
}`, "return 1", "return 0"],
      rust: [`fn bricks(rows: i32) -> i32 {
    if rows == 0 { return 1; }
    rows + bricks(rows - 1)
}

fn main() {
    println!("{}", bricks(4));
}`, "return 1", "return 0"],
      java: [`class Main {
    static int bricks(int rows) {
        if (rows == 0) return 1;
        return rows + bricks(rows - 1);
    }

    public static void main(String[] args) {
        System.out.println(bricks(4));
    }
}`, "return 1", "return 0"],
    });
