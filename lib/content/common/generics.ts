import type { Topic } from "../../content";

export const generics: Topic = {
  guide: {
    category: "Advanced",
    tags: "Generics,Type parameters,Type checking",
    description: "A lost property desk stores a written note in one box and a locker number in another. How can it use one box design and keep the two kinds of data separate?",
    overview: "A generic class lets you choose the kind of value it stores. The letter T stands for that choice. It is called a type parameter because you supply a type, such as String for text, when you use the class.",
    rule: "Choose the type inside angle brackets. Java uses that choice wherever T appears in the class and checks what goes into each box.",
    use: "Use a generic class when the steps stay the same but the kind of value changes. A box can store text or a number with the same code.",
    avoid: "If a box will always hold a name, use String directly. An extra type choice would give the reader more to keep track of.",
    why: "Without a type on the box, you might try to calculate with a note. A Box<String> tells Java that the value inside is text.",
    how: "Read Box<String> as a box of text. Read Box<Integer> as a box of whole numbers. Follow each value through the same constructor, the steps that fill a new box.",
    mistakes: "Use Integer inside the brackets for a whole number. Java does not accept int there. Leaving the brackets off loses the check that keeps the types separate.",
    uses: "A waiting list can store only patient names. A scores list can hold only numbers. Both can use the same list design.",
  },
  id: "generics",
  title: "Generics",
  realWorld: "A lost property desk stores a written note in one box and a locker number in another. How can it use one box design and keep the two kinds of data separate?",
  idea: "Choose the type inside angle brackets. Java uses that choice wherever T appears in the class and checks what goes into each box.",
  bridge: "Python can describe a list of names with list[str]. Java uses angle brackets, as in List<String>, and checks the type when it builds the program.",
  predict: { question: "What label is printed when the note and locker number are joined?", answer: "Locker 14" },
  expected: "Locker 14",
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
        "    Box<String> note = new Box<>(\"Locker\");",
        "String makes this a box of text. The empty angle brackets on the right let Java use the type on the left."
      ],
      [
        "    Box<Integer> key = new Box<>(14);",
        "Integer is the object form of a whole number. Java turns 14 into that form for this box."
      ],
      [
        "    System.out.println(note.value + \" \" + key.value);",
        "Read the value from each box. Join them with one space and print the label."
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
        "class Box<T> {",
        "The letter T stands for a type you will choose. Both boxes use this one class."
      ],
      [
        "  final T value;",
        "The field value holds one item of type T. The word final means the field can be set only once."
      ],
      [
        "  Box(T item) {",
        "This constructor takes one item. Its type must match the choice made for the box."
      ],
      [
        "    value = item;",
        "Store the item in this box. Each box has its own value."
      ],
      [
        "  }",
        "This closes the constructor. The box now holds the item it received."
      ],
      [
        "}",
        "This closes Box. The same design works for both choices of T."
      ],
    ],
  },
  fix: {
    java: `class Main {
  public static void main(String[] args) {
    Tag<Integer> pet = new Tag<>("Pip");
    System.out.println(pet.name);
  }
}
class Tag<T> {
  T name;
  Tag(T item) { name = item; }
}`,
  },
};

export const goGenerics: Topic = {
  guide: {
    category: "Types",
    tags: "Generics,Go",
    description: "A locker desk stores a word and a number. Can one box design hold either kind of value?",
    overview: "Generics let a definition use a type supplied later. A type says what kind of value can go in a box.",
    rule: "A type parameter is a name for that type. Put it in square brackets.",
    use: "Keep one design when only the stored type changes.",
    avoid: "Use a plain field when every item is text.",
    why: "One definition can check two kinds of contents.",
    how: "Create a text box and a number box and print their contents together.",
    mistakes: "Box[int] needs a whole number. Quoted digits are text.",
    uses: "A queue can use the same design for orders or messages.",
  },
  id: "generics",
  title: "Generics",
  realWorld: "A locker desk stores a word and a number. Can one box design hold either kind of value?",
  idea: "A type parameter is a name for that type. Put it in square brackets.",
  bridge: "Python can describe a list with list[str]. Go checks the chosen type when it builds the program.",
  predict: { question: "What label is printed when the word and number are joined?", answer: "Locker 14" },
  expected: "Locker 14",
  code: {
    go: [
      ["package main", "A package groups Go code. The name main marks a program you can run."],
      ["import \"fmt\"", "Import makes another package available. The fmt package has tools for printing."],
      ["type Box[T any] struct{ Item T }", "The name T stands for a type and any permits any type. Item must have the type chosen for T."],
      ["func main() {", "The word func defines a function, a named group of steps. Go starts in main and the brace opens its steps."],
      ["\tword := Box[string]{Item: \"Locker\"}", "Choose text for T. Store the word Locker in this box."],
      ["\tnumber := Box[int]{Item: 14}", "Choose a whole number this time. The second box holds the locker number."],
      ["\tfmt.Println(word.Item, number.Item)", "Read both fields. Println puts a space between them."],
      ["}", "Close the main function. The program ends when main returns."],
    ],
  },
  fix: { go: "package main\nimport \"fmt\"\ntype Tag[T any] struct{ Name T }\nfunc main() {\n\tpet := Tag[int]{Name: \"Pip\"}\n\tfmt.Println(pet.Name)\n}" },
};

export const rustGenerics: Topic = {
  id: "generics",
  title: "Generics",
  guide: {
    category: "Types",
    tags: "Generics,Rust",
    description: "A scorekeeper needs the first value from several different kinds of lists. Can one function do that?",
    overview: "A generic uses a placeholder type, often T. Rust fills it in when the code is used.",
    rule: "T is a name for the item type. The requirement T: Copy means Rust must be allowed to copy each item.",
    use: "Lists, maps and reusable helpers.",
    avoid: "Use a normal type when only one type is ever needed.",
    why: "One function can work with different item types if each item can be copied.",
    how: "Borrow a nonempty slice, copy the first item and print it.",
    mistakes: "Reading position zero on an empty slice fails. Check for an item first if the slice might be empty.",
    uses: "Lists, maps and reusable helpers.",
  },
  realWorld: "A scorekeeper needs the first value from several different kinds of lists. Can one function do that?",
  idea: "Add a trait bound when T must do something.",
  bridge: "Rust checks generic types before running; Python checks values while running.",
  predict: {"question":"Which score comes first?","answer":"7"},
  expected: "7",
  code: {
    rust: [
      ["fn first<T: Copy>(items: &[T]) -> T {", "T stands for any type that can be copied. The function returns one T."],
      ["    items[0]", "This gives back the first item. A final line with no semicolon is the result."],
      ["}", "This brace closes the block above. Rust continues after it."],
      ["fn main() {", "Rust starts running here. The steps sit between the braces."],
      ["    println!(\"{}\", first(&[7, 8, 9]));", "Here T becomes a number. The first item, 7, is printed."],
      ["}", "Close the main function. The program ends here."],
    ],
  },
  fix: { rust: "fn show<T>(value: T) {\n    println!(\"{value}\");\n}\nfn main() { show(\"hi\"); }" },
};
