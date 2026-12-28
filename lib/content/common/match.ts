import type { Topic } from "../../content";

export const match: Topic = {
  differences: {
    "python": "Python uses case and indentation. A case can also read fields from a dictionary.",
    "rust": "Rust uses => for each choice and checks that all possible inputs are covered."
  },
  guides: {
    python: {
      category: "Basics",
      tags: "Match,Cases",
      description: "A website reports code 404. How can you show a message people understand?",
      overview: "A status code is a number that describes a reply. In Python 3.10 or newer, match checks a value against choices called cases.",
      rule: "The first matching case runs. Put the catch-all choice last.",
      use: "Use match for several specific choices.",
      avoid: "Use if for a simple yes or no.",
      why: "Each number sits beside its message.",
      how: "Read the status and check the numbers from top to bottom.",
      mistakes: "The underscore accepts anything. Put it after specific numbers.",
      uses: "A menu can match each button number to a command.",
    }
  },
  guide: {
    category: "Control flow",
    tags: "Match,Pattern Matching,Arms,Guards,Wildcards,Expressions",
    description: "Learn how Rust uses the match expression to compare values against different patterns and execute code based on the matching pattern. Match is more powerful than a traditional switch statement because it supports pattern matching, value extraction, ranges, and exhaustive checking. Python also provides match-case syntax for structural pattern matching.",
    overview: "Imagine building an application that processes different types of user requests. A request might represent a successful operation, a missing resource, an authentication failure, or an unexpected error. Your application needs to identify each situation and execute the appropriate logic. Rust provides the match expression for this purpose. Match compares a value against multiple patterns and executes the code associated with the first matching pattern. Each pattern and its corresponding code form a match arm. Unlike a traditional switch statement, Rust requires every possible case to be handled, either explicitly or through a wildcard pattern. This is called exhaustive pattern matching. Match is also an expression, meaning it can return a value that can be assigned to a variable. Rust supports matching literal values, multiple alternatives, ranges, enums, and other patterns. Python also introduced match-case in version 3.10, allowing developers to perform structural pattern matching on values and data structures.",
    rule: "Start a match expression using the match keyword followed by the value you want to compare. Inside its body, define multiple arms using the pattern => expression syntax. Each arm represents a possible pattern and the code that should execute when that pattern matches. Separate arms using commas. Use _ as a wildcard pattern to handle all remaining cases. Rust requires match expressions to be exhaustive, so every possible case must be covered. You can also combine multiple patterns using the | operator, match ranges using ..=, and add conditions using match guards with if. Since match is an expression, each arm can return a value, provided all arms return compatible types. Python uses match followed by case statements, with _ acting as a wildcard pattern. However, Python does not enforce exhaustive matching.",
    use: "Use match when a value can have multiple possible states and each state requires different behavior. It is particularly useful when working with enums, HTTP response codes, application states, commands, and error handling. Rust developers frequently use match with Option and Result types to handle values that may be missing or operations that may fail. Use multiple patterns when different values should trigger the same behavior, and use match guards when a pattern needs an additional condition. Python match-case is useful when matching structured data, tuples, lists, dictionaries, and object patterns.",
    avoid: "Avoid using a large match expression when a simple if-else condition would be clearer. Do not forget to handle all possible cases in Rust, because the compiler will reject non-exhaustive match expressions. Avoid using the wildcard pattern too early when you need to handle specific cases separately, because it matches everything that remains. Also, remember that Rust match arms are separated by commas and use => rather than a colon. Python match-case should not be confused with a traditional switch statement because it supports structural pattern matching, including extracting values from data structures.",
    why: "Consider building an API that returns different HTTP status codes. A successful request might return 200, a missing resource might return 404, and an authentication failure might return 401. Without match, you might write several if-else conditions to handle every status code. As the application grows, these conditions can become difficult to maintain. Using match allows you to organize all possible cases in one place. You can even group multiple status codes into one pattern or use ranges to handle entire categories of responses. Rust also checks whether every possible case has been handled, helping prevent unexpected situations from being ignored. This makes match especially useful when working with enums and other types that represent a fixed set of possibilities.",
    how: "Start by declaring a variable containing an HTTP status code. Use match followed by the variable name and open its block. Define individual arms for important status codes such as 200, 404, and 500. Use the | operator to combine multiple status codes that should produce the same result. Use a range pattern such as 200..=299 to match all successful HTTP responses. Add a wildcard pattern using _ to handle all remaining values. Next, assign the result of the match expression to a variable to understand that match can return values. You can also use a match guard when a pattern needs an additional condition. In Python, use match and case statements to perform similar matching, with additional support for matching the structure of collections and objects.",
    mistakes: "A common beginner mistake is forgetting the wildcard pattern or another case that makes a Rust match exhaustive. Another mistake is using a colon instead of => between a pattern and its expression. Beginners also sometimes confuse .. with ..= when defining ranges. In Rust, ..= includes the ending value, while .. excludes it in range patterns. Another issue is assuming that match behaves exactly like switch in other languages. Rust match is an expression and does not fall through from one arm to another. Finally, remember that Python match-case does not enforce exhaustive matching, unlike Rust. A Python match statement can finish without any case matching.",
    uses: "Match is widely used in Rust applications for handling enums, application states, commands, HTTP responses, and error handling. It is particularly important when working with Option and Result because these types represent values that may or may not exist and operations that may succeed or fail. Compilers and interpreters use pattern matching to process different syntax structures. Python match-case is useful for processing structured input, parsing commands, matching API response structures, and handling different event types. Understanding match and pattern matching helps developers write clearer conditional logic and build applications that handle different situations reliably."
  },
  id: "match",
  title: "Match and Pattern Matching",
  realWorld: "Imagine building an API response handler that receives different HTTP status codes. A successful request may return 200, a missing resource may return 404, and an authentication failure may return 401. Instead of writing multiple conditional statements, you can use Rust's match expression to identify each status code and execute the appropriate logic. You can also group multiple values together or use ranges to handle entire categories of responses. Python provides similar matching through match-case.",
  code: {
    python: [
      ["status = 404","Store the reply code. It tells us what happened to a page request."],
      ["match status:","Look at this one value. Compare it with the cases below."],
      ["    case 200:","Check for a successful reply. Skip this choice if the number differs."],
      ["        print(\"Request successful\")","Tell the reader the request worked. This belongs only to case 200."],
      ["    case 404:","Check for a missing page. A match runs the next indented line."],
      ["        print(\"Resource not found\")","A resource is the page or file someone requested. Explain that it could not be found."],
      ["    case 500:","Check for a problem on the computer serving the site. Its code is 500."],
      ["        print(\"Internal server error\")","Report a problem inside the server. The server is the computer answering the request."],
      ["    case _:","Accept any remaining code. The underscore is a catch-all choice."],
      ["        print(\"Unknown status code\")","Show a general message. Try 418 to reach it."],
    ]
  },
  bridge: "Rust match and Python match-case provide a structured way to handle multiple possible patterns. Both allow developers to group alternatives, use wildcards, and add conditions to matching patterns. However, Rust match is an expression and requires exhaustive handling, meaning every possible case must be covered. Python match-case is a statement and does not enforce exhaustive matching. Rust also provides powerful pattern matching for enums, allowing developers to extract associated values directly. Python extends matching to the structure of dictionaries, lists, tuples, and objects. Go and Java use switch statements for similar branching requirements, but their syntax and pattern-matching capabilities differ. Understanding these differences helps developers choose the right control-flow construct for each language.",
  predict: {
    question: "What does the first match print for status 404?",
    answer: "Resource not found"
  },
  expected: "Resource not found\nClient Error",
  fix: {
    python: "status = 404\n\nmatch status:\n    case 200:\n        print(\"Request successful\")\n    case 404:\n        print(\"Resource not found\")"
  }
};

export const rustMatch: Topic = {
  id: "match",
  title: "Match",
  guide: {
    category: "Basics",
    tags: "Match,Rust",
    description: "A website returns code 404. How can you show a useful message?",
    overview: "A status code is a number describing a reply. A match compares it with choices called patterns.",
    rule: "Cover every possible value. The first matching choice runs.",
    use: "Each number sits beside its message.",
    avoid: "Read the number and follow one arrow.",
    why: "Put the underscore last because it accepts anything.",
    how: "A menu can match button numbers to commands.",
    mistakes: "Use match for several known choices.",
    uses: "Use if for one simple limit.",
  },
  realWorld: "A website returns code 404. How can you show a useful message?",
  idea: "Cover every possible value. The first matching choice runs.",
  bridge: "Rust checks that match covers all possible inputs. The underscore handles the rest.",
  predict: {"question":"What message appears for code 404?","answer":"Resource not found"},
  expected: "Resource not found",
  code: {
    rust: [
      ["fn main() {", "Rust starts in the function named main. The opening brace begins its steps."],
      ["    let status = 404;", "Store the reply code. Change it to try a different reply."],
      ["    match status {", "Compare the code to each choice. Read from top to bottom."],
      ["        200 => println!(\"Request successful\"),", "The arrow points to the action for 200. This message means success."],
      ["        404 => println!(\"Resource not found\"),", "A resource is the requested page or file. Code 404 says it could not be found."],
      ["        500 => println!(\"Internal server error\"),", "A server is the computer answering a request. This code reports a problem there."],
      ["        _ => println!(\"Unknown status code\"),", "The underscore accepts any remaining number. Try 418 to reach this line."],
      ["    }", "Close the match. Rust has picked one reply."],
      ["}", "Close the main function. The program ends here."],
    ],
  },
  fix: { rust: "fn main() {\n    let light = \"red\";\n    match light {\n        \"blue\" => println!(\"Stop\"),\n        _ => println!(\"Wait\"),\n    }\n}" },
};
