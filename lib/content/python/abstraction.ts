import type { Topic } from "../../content";

export const pythonAbstraction: Topic = {
  guide: {
    category: "OOP",
    tags: "Abstraction,Python",
    description: "A clerk needs a shipping label. How can the clerk print it without knowing the postage rule?",
    overview: "Abstraction gives someone a simple action and keeps the details behind it. Here the clerk asks for a label.",
    rule: "Give callers one clear method that does the whole job.",
    use: "Expose actions that match a user’s task.",
    avoid: "Avoid making callers repeat the hidden steps.",
    why: "The price can change without changing how a clerk prints a label.",
    how: "Have label ask for the price and build a line of text.",
    mistakes: "Calling postage alone gives a number. Call label for the complete text.",
    uses: "A checkout button can hide several payment steps.",
  },
  id: "abstraction",
  title: "Abstraction",
  realWorld: "A clerk needs a shipping label. How can the clerk print it without knowing the postage rule?",
  idea: "Give callers one clear method that does the whole job.",
  bridge: "",
  predict: { question: "What complete label appears?", answer: "Postage: 4" },
  expected: "Postage: 4",
  code: {
    python: [
      ["class BookParcel:","Define a parcel for books. It knows its postage rule."],
      ["    def postage(self):","Put the price calculation in one method. It can change later."],
      ["        return 2 * 2","Charge two units for each of two books. Return the price."],
      ["    def label(self):","Offer the action the clerk needs. It takes no price input."],
      ["        return f\"Postage: {self.postage()}\"","The f before the quotes lets braces insert a value into text. Ask for postage inside the braces."],
      ["parcel = BookParcel()","Prepare a book parcel. The clerk can now request its label."],
      ["print(parcel.label())","Ask for the full label in one step. Print the returned text."],
    ],
  },
  fix: { python: "class Clock:\n    def minutes(self):\n        return 5\n    def display(self):\n        return f\"{self.minutes()} min\"\nclock = Clock()\nprint(clock.minutes())" },
};
