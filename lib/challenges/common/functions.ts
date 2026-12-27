import { challenge } from "../define";

export default challenge(
    "Write a function that doubles a price of 7.", "14",
    {
      "meaning": "The function gives back 9.",
      "cause": "Adding two increases the price by two instead of doubling it.",
      "hint": "Look at the operator inside the function.",
      "avoid": "Try the function with zero. Doubling zero should give zero.",
      "steps": [
        "Look at the operator inside doublePrice.",
        "Replace n + 2 with n * 2.",
        "Run the program and check that it prints 14."
      ]
    },
    {
      python: [`def doublePrice(n):
    return n + 2

print(doublePrice(7))`, "n + 2", "n * 2"],
      go: [`package main
import "fmt"
func doublePrice(n int) int { return n + 2 }
func main() { fmt.Println(doublePrice(7)) }`, "n + 2", "n * 2"],
      rust: [`fn double_price(n: i32) -> i32 { n + 2 }
fn main() { println!("{}", double_price(7)); }`, "n + 2", "n * 2"],
      java: [`public class Main {
    static int doublePrice(int n) { return n + 2; }
    public static void main(String[] args) { System.out.println(doublePrice(7)); }
}`, "n + 2", "n * 2"],
    });
