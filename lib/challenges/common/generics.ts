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
    go: [`package main
import "fmt"
type Tag[T any] struct{ Name T }
func main() {
	pet := Tag[int]{Name: "Pip"}
	fmt.Println(pet.Name)
}`, "Tag[int]", "Tag[string]", {
      meaning: "Go rejects the pet name.",
      cause: "The tag expects a number.",
      hint: "Check the type inside the square brackets.",
      steps: ["Check the type inside the square brackets.","Replace \"Tag[int]\" with \"Tag[string]\".","Run the program and compare the output."],
    }],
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
