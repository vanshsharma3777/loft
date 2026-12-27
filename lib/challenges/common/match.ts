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
      rust: [`fn main() {
    let light = "red";
    match light {
        "blue" => println!("Stop"),
        _ => println!("Wait"),
    }
}`, "\"blue\"", "\"red\""],
      python: [`light = "red"
match light:
    case "blue": print("Stop")
    case _: print("Wait")`, "\"blue\"", "\"red\""],
    });
