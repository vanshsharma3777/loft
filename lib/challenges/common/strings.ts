import { challenge } from "../define";

export default challenge(
  "Join the shelf letter B and the number 12 with a dash. Print the shelf code.", "B-12",
  {
    meaning: "The shelf code contains a space.",
    cause: "The quoted space is part of the printed text.",
    hint: "Look at the short piece of text between the two plus signs.",
    steps: ["Look at the short piece of text between the two plus signs.","Replace \" \" with \"-\".","Run the program and check that it prints B-12."],
    avoid: "Check the exact marks and spaces in every code.",
  },
  {
    python: ["shelf = \"B\"\nslot = \"12\"\nprint(shelf + \" \" + slot)", '" "', '"-"'],
    go: [`package main
import "fmt"
func main() {
	shelf, slot := "B", "12"
	fmt.Println(shelf + " " + slot)
}`, '" "', '"-"'],
    java: [`class Main {
  public static void main(String[] args) {
    String shelf = "B";
    String slot = "12";
    System.out.println(shelf + " " + slot);
  }
}`, "\" \"", "\"-\""],
  },
);
