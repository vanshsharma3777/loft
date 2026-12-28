import type { Topic } from "../../content";

export const strings: Topic = {
  guides: {
    python: {
      category: "Basics",
      tags: "Text,Joining strings",
      description: "A school needs a badge with a space between two names. How can you print it?",
      overview: "A string is text inside quotes. It can include spaces and digits.",
      rule: "Use + to join strings.",
      why: "Keep names separate until you print the badge.",
      how: "Join the first name, one space and the last name.",
      use: "Use text for codes like 007.",
      avoid: "Use numbers for sums.",
      mistakes: "Spaces outside quotes do not appear on the badge.",
      uses: "Mail labels join house numbers and street names.",
    },
  },
  guide: {
    category: "Basics",
    tags: "Text,String,Joining text",
    description: "A school prints name badges. How can you turn a first name and a last name into one line with a space between them?",
    overview: "A string is text. It can contain letters, digits, spaces or even no characters at all. In Java, write String with a capital S and put the text itself inside double quotes.",
    rule: "Use + to join pieces of text. Put a space inside quotes wherever the reader needs a gap.",
    use: "Keep a number as text when each digit matters. A ticket code like \"007\" keeps its two leading zeros.",
    avoid: "Use a number for a calculation. Joining \"2\" and \"3\" gives \"23\", while adding 2 and 3 gives 5.",
    why: "The school already stores the names separately. Joining them when printing a badge lets the same records work for a class list that shows last names first.",
    how: "Read the pieces from left to right. Start with the first name, add one space, then add the last name. Store that new text as badge.",
    mistakes: "Spaces around the plus sign make code easier to read. Only spaces inside the quotes appear on the badge. Try changing the space to a dash.",
    uses: "A delivery label joins a house number and street name. A reminder can join a greeting to a customer’s name.",
  },
  id: "strings",
  title: "Strings",
  realWorld: "A school prints name badges. How can you turn a first name and a last name into one line with a space between them?",
  idea: "Use + to join pieces of text. Put a space inside quotes wherever the reader needs a gap.",
  bridge: "Python also joins text with +. Java writes String before the name the first time you store text.",
  predict: { question: "What full name appears on the badge?", answer: "Mira Shah" },
  expected: "Mira Shah",
  code: {
    python: [
      ["first = \"Mira\"","Give the first name a label called first. The quotes tell Python to store text."],
      ["last = \"Shah\"","Store the family name separately. Now either name can change on its own."],
      ["badge = first + \" \" + last","Join the two names. The middle string adds one space."],
      ["print(badge)","Show the finished badge. The quotes stay out of the printed name."],
    ],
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
        "    String first = \"Mira\";",
        "String says this name holds text. The equals sign stores the letters Mira in first."
      ],
      [
        "    String last = \"Shah\";",
        "Store the family name separately. The quotes mark the edges of the text and do not appear on the badge."
      ],
      [
        "    String badge = first + \" \" + last;",
        "Each plus sign joins two pieces of text. The middle piece is a single space."
      ],
      [
        "    System.out.println(badge);",
        "This command shows the value stored in badge. It prints the joined name on one line."
      ],
      [
        "  }",
        "This brace ends main. There are no more steps to run."
      ],
      [
        "}",
        "This closes the Main class. Its starting steps are complete."
      ],
    ],
  },
  fix: {
    python: "shelf = \"B\"\nslot = \"12\"\nprint(shelf + \" \" + slot)",
    java: `class Main {
  public static void main(String[] args) {
    String shelf = "B";
    String slot = "12";
    System.out.println(shelf + " " + slot);
  }
}`,
  },
};

export const goStrings: Topic = {
  guide: {
    category: "Basics",
    tags: "Strings,Go",
    description: "A school needs the first and last name on one badge. Where does the space go?",
    overview: "A string is text. Double quotes mark the start and end of each string.",
    rule: "Use + to join text, including spaces inside quotes.",
    use: "Keep digits as text when leading zeros matter.",
    avoid: "Use numbers for arithmetic.",
    why: "Keep the names separate so a list can show the family name first.",
    how: "Join two names with a space between them.",
    mistakes: "Spaces outside quotes separate code. They do not add spaces to the badge.",
    uses: "A mailing label joins a house number and street name.",
  },
  id: "strings",
  title: "Strings",
  realWorld: "A school needs the first and last name on one badge. Where does the space go?",
  idea: "Use + to join text, including spaces inside quotes.",
  bridge: "Python also joins strings with +. Go uses double quotes for these strings.",
  predict: { question: "What full name appears on the badge?", answer: "Mira Shah" },
  expected: "Mira Shah",
  code: {
    go: [
      ["package main", "A package groups Go code. The name main marks a program you can run."],
      ["import \"fmt\"", "Import makes another package available. The fmt package has tools for printing."],
      ["func main() {", "The word func defines a function, a named group of steps. Go starts in main and the brace opens its steps."],
      ["\tfirst := \"Mira\"", "Store the given name. The quotes mark text."],
      ["\tlast := \"Shah\"", "Keep the family name under last. You can change it separately."],
      ["\tbadge := first + \" \" + last", "Join the three pieces from left to right. The middle piece is one space."],
      ["\tfmt.Println(badge)", "Print the finished name. The quotes stay out of the output."],
      ["}", "Close the main function. The program ends when main returns."],
    ],
  },
  fix: { go: "package main\nimport \"fmt\"\nfunc main() {\n\tshelf, slot := \"B\", \"12\"\n\tfmt.Println(shelf + \" \" + slot)\n}" },
};

export const rustStrings: Topic = {
  id: "strings",
  title: "Strings",
  guide: {
    category: "Basics",
    tags: "Strings,Rust",
    description: "How can a librarian add a shelf code to a book title?",
    overview: "A String is text that you own and can grow. A &str is a borrowed view of text.",
    rule: "Use String when the text must change.",
    use: "Names, messages and file paths.",
    avoid: "Fixed text that never changes can stay a &str.",
    why: "The title already exists. A growing String lets you add the location in place.",
    how: "Start with Dune and append a space and the shelf mark.",
    mistakes: "Calling push_str needs a mut String.",
    uses: "Names, messages and file paths.",
  },
  realWorld: "How can a librarian add a shelf code to a book title?",
  idea: "Use String when the text must change.",
  bridge: "Python text cannot change in place; a mut Rust String can.",
  predict: {"question":"What full label is printed?","answer":"Dune A1"},
  expected: "Dune A1",
  code: {
    rust: [
      ["fn main() {", "Rust starts running here. The steps sit between the braces."],
      ["    let mut label = String::from(\"Dune\");", "String::from makes text that label owns. The word mut allows changes."],
      ["    label.push_str(\" A1\");", "push_str adds text to the end. The label grows."],
      ["    println!(\"{label}\");", "This prints the label. The braces are replaced by its value."],
      ["}", "Close the main function. The program ends here."],
    ],
  },
  fix: { rust: "fn main() {\n    let word = String::from(\"Hi\");\n    word.push('!');\n    println!(\"{word}\");\n}" },
};
