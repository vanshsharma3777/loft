import { challenge } from "../define";

export default challenge(
    "Print the price of the first fruit.", "4",
    {
      "meaning": "The program prints the price of a pear.",
      "cause": "Position 1 selects the second fruit.",
      "hint": "Check the position used to choose a fruit. Counting starts at zero.",
      "avoid": "Check the first and last positions before looking up a price.",
      "steps": [
        "Check the position used to choose a fruit. Counting starts at zero.",
        "Replace fruits[1] with fruits[0].",
        "Run the program and check that it prints 4."
      ]
    },
    {
      python: [`fruits = ["apple", "pear"]
prices = {"apple": 4, "pear": 7}
print(prices[fruits[1]])`, "fruits[1]", "fruits[0]"],
      go: [`package main
import "fmt"
func main() {
    fruits := []string{"apple", "pear"}
    prices := map[string]int{"apple": 4, "pear": 7}
    fmt.Println(prices[fruits[1]])
}`, "fruits[1]", "fruits[0]"],
      rust: [`use std::collections::HashMap;
fn main() {
    let fruits = vec!["apple", "pear"];
    let prices = HashMap::from([("apple", 4), ("pear", 7)]);
    println!("{}", prices[fruits[1]]);
}`, "fruits[1]", "fruits[0]"],
      java: [`import java.util.Map;
public class Main {
    public static void main(String[] args) {
        String[] fruits = {"apple", "pear"};
        var prices = Map.of("apple", 4, "pear", 7);
        System.out.println(prices.get(fruits[1]));
    }
}`, "fruits[1]", "fruits[0]"],
    });
