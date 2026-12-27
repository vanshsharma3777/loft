import { challenge } from "../define";

export default challenge(
    "A pond freezes at 0 degrees or below. Print Ice at freezing temperatures and Water otherwise.", "Ice",
    {
      "meaning": "The pond is at zero, but the program prints Water.",
      "cause": "The comparison tests for temperatures above zero. It chooses the wrong path for ice.",
      "hint": "Check which side of zero counts as ice. Include zero itself.",
      "steps": [
        "Find the comparison with zero.",
        "Use <= to include zero and colder temperatures."
      ],
      "avoid": "Test a cold day, exactly zero and a warm day."
    }, {
      python: [`temp = 0
if temp > 0:
    print("Ice")
else:
    print("Water")`, "> 0", "<= 0"],
      go: [`package main
import "fmt"

func main() {
    temp := 0
    if temp > 0 {
        fmt.Println("Ice")
    } else {
        fmt.Println("Water")
    }
}`, "> 0", "<= 0"],
      rust: [`fn main() {
    let temp = 0;
    if temp > 0 {
        println!("Ice");
    } else {
        println!("Water");
    }
}`, "> 0", "<= 0"],
      java: [`class Main {
    public static void main(String[] args) {
        int temp = 0;
        if (temp > 0) {
            System.out.println("Ice");
        } else {
            System.out.println("Water");
        }
    }
}`, "> 0", "<= 0"],
    });
