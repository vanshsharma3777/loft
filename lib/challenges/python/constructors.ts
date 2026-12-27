import type { Challenge } from "../define";

export default {
  goal: "Create a book with the title Orbit and print the title from the book.",
  expected: "Orbit",
  broken: `class Book:
    def __init__(self, title):
        title = title

book = Book("Orbit")
print(book.title)`,
  fixed: `class Book:
    def __init__(self, title):
        self.title = title

book = Book("Orbit")
print(book.title)`,
  meaning: "Python cannot find title on the book.",
  cause: "The assignment only changes the local name title.",
  hint: "Write the value on self so the book keeps it.",
  steps: [
    "Write the value on self so the book keeps it.",
    "Replace title = title with self.title = title.",
    "Run the program and check the output."
  ],
  avoid: "Try reading each required attribute just after creating an object."
} satisfies Challenge;
