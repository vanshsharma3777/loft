import { challenge } from "../define";

export default challenge(
    "A bus has 36 seats. Nine are taken. Print how many seats are still free.", "27",
    {
      "meaning": "The program prints 9, the number of seats in use.",
      "cause": "The calculation saves the right number in free, but the print line reads taken.",
      "hint": "Check which name the last line reads. Is it the number of empty seats?",
      "steps": [
        "Find the name that stores seats minus taken.",
        "Print free instead of taken."
      ],
      "avoid": "Read each name aloud before using it. Ask what number it holds."
    }, {
      python: [`seats = 36
taken = 9
free = seats - taken
print(taken)`, "taken)", "free)"],
      go: [`package main
import "fmt"

func main() {
    seats := 36
    taken := 9
    free := seats - taken
    fmt.Println(seats - free)
}`, "seats - free", "free", {
        "cause": "Subtracting the empty seats from all seats counts the occupied ones again.",
        "hint": "The name free already holds the number of empty seats. Check what the print line subtracts.",
        "steps": [
          "Find the calculation that stores the empty seat count.",
          "Print free on its own."
        ]
      }],
      rust: [`fn main() {
    let seats = 36;
    let taken = 9;
    let free = seats - taken;
    println!("{}", taken);
}`, "taken)", "free)"],
      java: [`class Main {
    public static void main(String[] args) {
        int seats = 36;
        int taken = 9;
        int free = seats - taken;
        System.out.println(taken);
    }
}`, "taken)", "free)"],
    });
