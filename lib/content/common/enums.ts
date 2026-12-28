import type { Topic } from "../../content";

export const enums: Topic = {
  guide: {
    category: "Advanced",
    tags: "Enum,Named choices,Order status",
    description: "A cafe needs a clear way to say whether a drink is waiting, ready or collected. How can you keep a spelling mistake off the order board?",
    overview: "An enum is a type with a fixed set of named choices. A type tells Java which values a name can hold. Here the type is Stage and the choices are WAITING, READY and COLLECTED.",
    rule: "Write the enum name, a dot and one of its choices. Java checks that the choice belongs to that enum before the program runs.",
    use: "Use an enum when you can list all the allowed choices, such as the days of the week.",
    avoid: "A customer can have any name. Keep that as text instead of trying to list every possible name in an enum.",
    why: "With plain text, a misspelling can look like a new stage. With an enum, Java points to the unknown choice before the board runs.",
    how: "Start the drink at WAITING. When the drink is made, store READY in the same place. Read the current value after that change.",
    mistakes: "The text \"READY\" and the choice Stage.READY look similar on screen. Only the second one is a Stage. Listing choices also does not enforce the order of changes.",
    uses: "A game can use named directions for movement. A calendar can use named choices for weekly and monthly reminders.",
  },
  id: "enums",
  title: "Enums",
  realWorld: "A cafe needs a clear way to say whether a drink is waiting, ready or collected. How can you keep a spelling mistake off the order board?",
  idea: "Write the enum name, a dot and one of its choices. Java checks that the choice belongs to that enum before the program runs.",
  bridge: "Python can import Enum to define named choices. Java has the word enum built in.",
  predict: { question: "Which stage appears on the board after the drink is made?", answer: "READY" },
  expected: "READY",
  code: {
    java: [
      [
        "class Main {",
        "A class groups related code under one name. Main holds the starting steps of this program."
      ],
      [
        "  public static void main(String[] args) {",
        "Java starts in main. Public and static let Java call it directly, and void means it sends nothing back. String[] args holds any words supplied at startup."
      ],
      [
        "    Stage drink = Stage.WAITING;",
        "Stage limits the choices for drink. The dot picks WAITING from the list below."
      ],
      [
        "    drink = Stage.READY;",
        "The drink is now ready for pickup. Replace the earlier choice with READY."
      ],
      [
        "    System.out.println(drink);",
        "Print the choice currently stored in drink. Java shows its name in capital letters here."
      ],
      [
        "  }",
        "This brace ends main. There are no more steps to run."
      ],
      [
        "}",
        "This closes the Main class. Its starting steps are complete."
      ],
      [
        "enum Stage {",
        "The word enum starts a fixed set of choices. Stage is the name of this set."
      ],
      [
        "  WAITING, READY, COLLECTED",
        "The commas separate the three choices. Writing their names in capitals helps people spot them."
      ],
      [
        "}",
        "This closes Stage. The program can now refer to each choice by name."
      ],
    ],
  },
  fix: {
    java: `class Main {
  public static void main(String[] args) {
    Direction sign = Direction.WEST;
    System.out.println(sign);
  }
}
enum Direction { NORTH, EAST, SOUTH, WEST }`,
  },
};

export const rustEnums: Topic = {
  id: "enums",
  title: "Enums",
  guide: {
    category: "Types",
    tags: "Enums,Rust",
    description: "A crossing has a red or green light. Which instruction should the sign show?",
    overview: "An enum is a type with a fixed set of choices. match checks which choice you have.",
    rule: "A match must cover every choice.",
    use: "Order states, menu choices and directions.",
    avoid: "Do not use an enum for open-ended values such as names.",
    why: "One enum value represents exactly one state, so the sign cannot be both red and green.",
    how: "Set the light and follow the matching arrow.",
    mistakes: "Leaving out a choice does not compile.",
    uses: "Order states, menu choices and directions.",
  },
  realWorld: "A crossing has a red or green light. Which instruction should the sign show?",
  idea: "A match must cover every choice.",
  bridge: "Rust makes you handle every choice, which Python does not require.",
  predict: {"question":"Which instruction appears for green?","answer":"Go"},
  expected: "Go",
  code: {
    rust: [
      ["enum Light { Red, Green }", "This creates a type with two choices. A Light is always one of them."],
      ["fn main() {", "Rust starts running here. The steps sit between the braces."],
      ["    let light = Light::Green;", "The :: picks one choice. light is now Green."],
      ["    match light {", "match compares light with each pattern. Only one arm runs."],
      ["        Light::Red => println!(\"Stop\"),", "This arm is for Red. It is skipped here."],
      ["        Light::Green => println!(\"Go\"),", "This arm matches Green. It prints Go."],
      ["    }", "This brace closes the block above. Rust continues after it."],
      ["}", "Close the main function. The program ends here."],
    ],
  },
  fix: { rust: "enum Door { Open, Closed }\nfn main() {\n    match Door::Closed {\n        Door::Open => println!(\"Open\"),\n    }\n}" },
};
