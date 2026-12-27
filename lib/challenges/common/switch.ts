import { challenge } from "../define";

export default challenge(
    "Print Stop for a red light.", "Stop",
    {
      "meaning": "The light is red but the program prints Wait.",
      "cause": "The stop rule checks for blue.",
      "hint": "Check which color selects Stop.",
      "avoid": "Test each light color with its own input.",
      "steps": [
        "Check which color selects Stop.",
        "Replace \"blue\" with \"red\".",
        "Run the program and check that it prints Stop."
      ]
    },
    {
      go: [`package main
import "fmt"
func main() {
    light := "red"
    switch light {
    case "blue": fmt.Println("Stop")
    default: fmt.Println("Wait")
    }
}`, "\"blue\"", "\"red\""],
      java: [`public class Main {
    public static void main(String[] args) {
        String light = "red";
        switch (light) {
            case "blue": System.out.println("Stop"); break;
            default: System.out.println("Wait");
        }
    }
}`, "\"blue\"", "\"red\""],
    });
