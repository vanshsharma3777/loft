import type { Topic } from "../../content";

export const rustOptionAndResult: Topic = {
  id: "option-and-result",
  title: "Option and Result",
  guide: {
    category: "Types",
    tags: "Option and Result,Rust",
    description: "A shop reads a price from a form. Can it tell a missing price from text that is not a number?",
    overview: "Option uses Some for a present value and None for a missing one. Result uses Ok for success and Err for failure.",
    rule: "Handle both cases before using the value.",
    use: "Searching, reading files and parsing input.",
    avoid: "Avoid unwrap when missing data is expected, because it can stop the program.",
    why: "A blank form needs a different message from a failed conversion.",
    how: "Try to read the text as a number and choose a response for success or failure.",
    mistakes: "An Option<i32> cannot be added to a number directly.",
    uses: "Searching, reading files and parsing input.",
  },
  realWorld: "A shop reads a price from a form. Can it tell a missing price from text that is not a number?",
  idea: "Handle both cases before using the value.",
  bridge: "Rust uses Option where Python often uses None, and the compiler makes you check it.",
  predict: {"question":"What does the program print for the text 8?","answer":"8"},
  expected: "8",
  code: {
    rust: [
      ["fn main() {", "Rust starts running here. The steps sit between the braces."],
      ["    let parsed = \"8\".parse::<i32>();", "parse tries to turn text into a number. It gives a Result, because it can fail."],
      ["    match parsed {", "Check which kind of Result we got. Each case has its own arm."],
      ["        Ok(n) => println!(\"{n}\"),", "Ok holds the number. It is named n and printed."],
      ["        Err(_) => println!(\"bad input\"),", "Err means parsing failed. The underscore ignores the details."],
      ["    }", "This brace closes the block above. Rust continues after it."],
      ["}", "Close the main function. The program ends here."],
    ],
  },
  fix: { rust: "fn main() {\n    let price: Option<i32> = None;\n    println!(\"{}\", price.unwrap());\n}" },
};
