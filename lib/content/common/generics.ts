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
