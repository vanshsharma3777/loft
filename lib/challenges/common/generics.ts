import { challenge } from "../define";

export default challenge(
  "A pet shelter stores the name Pip in a tag. Choose a type that accepts the name and print it.", "Pip",
  {
    meaning: "Java rejects the pet name.",
    cause: "The tag expects a whole number, but Pip is text.",
    hint: "Check the type between the angle brackets on the left.",
    steps: ["Check the type between the angle brackets on the left.","Replace Tag<Integer> with Tag<String>.","Run the program and check that it prints Pip."],
    avoid: "Choose the type that matches the actual item.",
  },
  {
    java: [`class Main {
  public static void main(String[] args) {
    Tag<Integer> pet = new Tag<>("Pip");
    System.out.println(pet.name);
  }
}
class Tag<T> {
  T name;
  Tag(T item) { name = item; }
}`, "Tag<Integer>", "Tag<String>"],
  },
);
