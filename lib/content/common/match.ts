import type { Topic } from "../../content";

export const match: Topic = {
  differences: {
    "python": "Python uses case and indentation. A case can also read fields from a dictionary.",
    "rust": "Rust uses => for each choice and checks that all possible inputs are covered."
  },
  guides: {
    "python": {
      "category": "Control flow",
      "tags": "Match,Patterns,Guards,Dictionaries",
      "description": "Use match and case in Python 3.10 or newer to choose what happens next.",
      "overview": "A website sends a number with each reply. A 200 means the request worked. A 404 means the page was missing. Match the number to a useful message.",
      "rule": "Python checks cases from top to bottom. Only the first matching case runs. Put case _ last to catch anything left over.",
      "use": "Use match when one value can take several forms, like a number or a dictionary with specific keys.",
      "avoid": "For a simple yes or no question, use if and else.",
      "why": "A list of cases keeps each possible reply next to the action it needs.",
      "how": "Start with match status: and indent each case. The | symbol lets one case accept several values. An if after a pattern adds a test called a guard.",
      "mistakes": "A bare name in a case stores the value. To check for a specific word, put quotes around it.",
      "uses": "Match can handle web replies, menu choices and dictionaries that describe different kinds of users."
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
    rust: [
      [
        "fn main() {",
        "Define the main function, which is the entry point of the Rust program."
      ],
      [
        "    // Store an HTTP status code",
        "We will use HTTP status codes to understand how match selects different execution paths."
      ],
      [
        "    let status = 404;",
        "Declare a variable named status and assign it the value 404. Rust infers its integer type from the value."
      ],
      [
        "    // Basic match expression",
        "The match keyword compares a value against multiple patterns."
      ],
      [
        "    match status {",
        "Start a match expression and provide status as the value that will be compared against the patterns."
      ],
      [
        "        200 => println!(\"Request successful\"),",
        "If status is 200, execute this arm and display a success message. The => operator separates the pattern from its corresponding expression."
      ],
      [
        "        404 => println!(\"Resource not found\"),",
        "If status is 404, execute this arm and display a resource-not-found message."
      ],
      [
        "        500 => println!(\"Internal server error\"),",
        "If status is 500, execute this arm and display an internal server error message."
      ],
      [
        "        _ => println!(\"Unknown status code\"),",
        "The underscore is a wildcard pattern. It matches every value not handled by the previous arms."
      ],
      [
        "    }",
        "Close the match expression. Rust checks that every possible value is covered by the patterns."
      ],
      [
        "    // Match multiple values",
        "You can combine multiple patterns using the | operator when they should execute the same code."
      ],
      [
        "    match status {",
        "Start another match expression using the same status variable."
      ],
      [
        "        200 | 201 | 202 => println!(\"Request completed successfully\"),",
        "Match any of the three status codes. The | operator combines alternatives into one pattern."
      ],
      [
        "        400 | 401 | 403 => println!(\"Client authorization or request error\"),",
        "Execute the same code when status is 400, 401, or 403."
      ],
      [
        "        500 | 502 | 503 => println!(\"Server error\"),",
        "Group multiple server-related status codes into one arm."
      ],
      [
        "        _ => println!(\"Other response\"),",
        "Handle every remaining status code using the wildcard pattern."
      ],
      [
        "    }",
        "Close the match expression."
      ],
      [
        "    // Match ranges",
        "Rust supports range patterns that allow you to match a sequence of values."
      ],
      [
        "    match status {",
        "Start a match expression to categorize HTTP status codes."
      ],
      [
        "        200..=299 => println!(\"Successful response\"),",
        "The inclusive range 200..=299 matches every integer from 200 through 299, including both endpoints."
      ],
      [
        "        400..=499 => println!(\"Client error\"),",
        "Match every integer between 400 and 499, including both endpoints."
      ],
      [
        "        500..=599 => println!(\"Server error\"),",
        "Match every integer between 500 and 599."
      ],
      [
        "        _ => println!(\"Other response\"),",
        "Handle all values that do not belong to the specified ranges."
      ],
      [
        "    }",
        "Close the match expression."
      ],
      [
        "    // Match as an expression",
        "Unlike a traditional switch statement, Rust match is an expression and can return a value."
      ],
      [
        "    let message = match status {",
        "Assign the result of the match expression to a variable named message."
      ],
      [
        "        200..=299 => \"Success\",",
        "If status belongs to the successful response range, the expression produces the string slice Success."
      ],
      [
        "        400..=499 => \"Client Error\",",
        "If status belongs to the client error range, return Client Error."
      ],
      [
        "        500..=599 => \"Server Error\",",
        "If status belongs to the server error range, return Server Error."
      ],
      [
        "        _ => \"Unknown\",",
        "Return Unknown for every other status code. This also ensures the match is exhaustive."
      ],
      [
        "    };",
        "Complete the match expression. The selected arm's value is assigned to message."
      ],
      [
        "    println!(\"{}\", message);",
        "Print the value returned by the match expression."
      ],
      [
        "    // Match guards",
        "A match guard adds an additional condition to a pattern using the if keyword."
      ],
      [
        "    let age = 21;",
        "Declare an age variable to demonstrate conditional pattern matching."
      ],
      [
        "    match age {",
        "Start a match expression using age."
      ],
      [
        "        value if value < 18 => println!(\"Minor\"),",
        "Bind the matched value to value and execute this arm only if the additional guard condition is true."
      ],
      [
        "        value if value < 60 => println!(\"Adult\"),",
        "Match values that are not below 18 but are below 60."
      ],
      [
        "        _ => println!(\"Senior\"),",
        "Handle all remaining values."
      ],
      [
        "    }",
        "Close the match expression. Match guards are useful when simple patterns need additional conditions."
      ],
      [
        "    // Match enum variants",
        "Pattern matching is especially useful with enums because it can identify variants and extract their associated values."
      ],
      [
        "    enum PaymentStatus {",
        "Declare an enum named PaymentStatus representing different payment states."
      ],
      [
        "        Pending,",
        "Define a variant representing a payment that has not yet been completed."
      ],
      [
        "        Completed,",
        "Define a variant representing a successful payment."
      ],
      [
        "        Failed(String),",
        "Define a variant that stores a String containing the reason for payment failure."
      ],
      [
        "    }",
        "Close the enum definition."
      ],
      [
        "    let payment = PaymentStatus::Failed(String::from(\"Insufficient balance\"));",
        "Create a PaymentStatus value using the Failed variant and attach an error message to it."
      ],
      [
        "    match payment {",
        "Start matching against the payment value."
      ],
      [
        "        PaymentStatus::Pending => println!(\"Payment is pending\"),",
        "Check whether the payment contains the Pending variant."
      ],
      [
        "        PaymentStatus::Completed => println!(\"Payment completed\"),",
        "Check whether the payment contains the Completed variant."
      ],
      [
        "        PaymentStatus::Failed(reason) => println!(\"Payment failed: {}\", reason),",
        "Match the Failed variant and extract its associated String value into the variable reason."
      ],
      [
        "    }",
        "Close the match expression. Every enum variant has been handled."
      ],
      [
        "}",
        "Close the main function."
      ]
    ],
    python: [
      [
        "# Match-case requires Python 3.10 or newer",
        "Python introduced structural pattern matching through match-case in version 3.10."
      ],
      [
        "status = 404",
        "Create a variable named status and assign the HTTP status code 404."
      ],
      [
        "# Basic match-case",
        "The match statement compares a value against multiple case patterns."
      ],
      [
        "match status:",
        "Start a match statement using status as the value to compare."
      ],
      [
        "    case 200:",
        "Check whether status equals 200."
      ],
      [
        "        print(\"Request successful\")",
        "Execute this statement when the first pattern matches."
      ],
      [
        "    case 404:",
        "Check whether status equals 404."
      ],
      [
        "        print(\"Resource not found\")",
        "Display a resource-not-found message."
      ],
      [
        "    case 500:",
        "Check whether status equals 500."
      ],
      [
        "        print(\"Internal server error\")",
        "Display an internal server error message."
      ],
      [
        "    case _:",
        "The underscore is a wildcard pattern that matches any remaining value."
      ],
      [
        "        print(\"Unknown status code\")",
        "Execute this statement when none of the previous patterns match."
      ],
      [
        "# Match multiple values",
        "Python uses the | operator to combine multiple alternative patterns."
      ],
      [
        "match status:",
        "Start another match statement."
      ],
      [
        "    case 200 | 201 | 202:",
        "Match any of the three specified status codes."
      ],
      [
        "        print(\"Request completed successfully\")",
        "Execute the same code for all three matching values."
      ],
      [
        "    case 400 | 401 | 403:",
        "Match any of these client-related status codes."
      ],
      [
        "        print(\"Client error\")",
        "Display a client error message."
      ],
      [
        "    case _:",
        "Handle all other values."
      ],
      [
        "        print(\"Other response\")",
        "Display a fallback message."
      ],
      [
        "# Match guards",
        "Python allows additional conditions in a case using the if keyword."
      ],
      [
        "age = 21",
        "Create an age variable."
      ],
      [
        "match age:",
        "Start matching against age."
      ],
      [
        "    case value if value < 18:",
        "Bind the matched value to value and check whether it is below 18."
      ],
      [
        "        print(\"Minor\")",
        "Execute this statement if the guard condition is true."
      ],
      [
        "    case value if value < 60:",
        "Check whether the value is below 60 after the previous case did not match."
      ],
      [
        "        print(\"Adult\")",
        "Execute this statement for adults."
      ],
      [
        "    case _:",
        "Handle every remaining value."
      ],
      [
        "        print(\"Senior\")",
        "Display the senior category."
      ],
      [
        "# Structural pattern matching",
        "Python can match the structure of collections and extract their values."
      ],
      [
        "user = {\"name\": \"Vansh\", \"role\": \"admin\"}",
        "Create a dictionary containing user information."
      ],
      [
        "match user:",
        "Start matching against the dictionary."
      ],
      [
        "    case {\"name\": name, \"role\": \"admin\"}:",
        "Match a dictionary containing the required name and role keys. The name pattern captures the corresponding value into a variable."
      ],
      [
        "        print(f\"Welcome admin {name}\")",
        "Display a welcome message using the extracted name."
      ],
      [
        "    case {\"name\": name}:",
        "Match any dictionary containing a name key, regardless of its other values."
      ],
      [
        "        print(f\"Welcome user {name}\")",
        "Display a normal user welcome message."
      ],
      [
        "    case _:",
        "Handle values that do not match either dictionary pattern."
      ],
      [
        "        print(\"Unknown user\")",
        "Display a fallback message."
      ]
    ]
  },
  bridge: "Rust match and Python match-case provide a structured way to handle multiple possible patterns. Both allow developers to group alternatives, use wildcards, and add conditions to matching patterns. However, Rust match is an expression and requires exhaustive handling, meaning every possible case must be covered. Python match-case is a statement and does not enforce exhaustive matching. Rust also provides powerful pattern matching for enums, allowing developers to extract associated values directly. Python extends matching to the structure of dictionaries, lists, tuples, and objects. Go and Java use switch statements for similar branching requirements, but their syntax and pattern-matching capabilities differ. Understanding these differences helps developers choose the right control-flow construct for each language.",
  predict: {
    question: "What does the first match print for status 404?",
    answer: "Resource not found"
  },
  expected: "Resource not found\nClient Error",
  fix: {
    rust: "fn main() {\n    let status = 404;\n\n    match status {\n        200 => println!(\"Request successful\"),\n        404 => println!(\"Resource not found\"),\n        500 => println!(\"Internal server error\"),\n    }\n}",
    python: "status = 404\n\nmatch status:\n    case 200:\n        print(\"Request successful\")\n    case 404:\n        print(\"Resource not found\")"
  }
};
