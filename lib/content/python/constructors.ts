import type { Topic } from "../../content";

export const pythonConstructors: Topic = {
  guide: {
    category: "OOP",
    tags: "Constructors,Python",
    description: "Two passengers book different seats. How can each ticket remember its own number?",
    overview: "A constructor call makes an object. Python then uses the initializer, named __init__, to set its starting values.",
    rule: "Pass each starting value when you create the object.",
    use: "Use setup code for values every object needs.",
    avoid: "Keep later changes such as cancellations in other methods.",
    why: "A new ticket should already know its seat.",
    how: "Create two tickets and look back at the first.",
    mistakes: "Writing seat = seat alone saves nothing on the ticket. Use self.seat.",
    uses: "An order can start with a customer name and an empty basket.",
  },
  id: "constructors",
  title: "Constructors",
  realWorld: "Two passengers book different seats. How can each ticket remember its own number?",
  idea: "Pass each starting value when you create the object.",
  bridge: "",
  predict: { question: "Which seat is on the first ticket?", answer: "12" },
  expected: "12",
  code: {
    python: [
      ["class Ticket:","Define a plan for tickets. Each ticket will have a seat."],
      ["    def __init__(self, seat):","Accept a seat during setup. Python supplies the new ticket as self."],
      ["        self.seat = seat","Read the supplied seat on the right. Store it on this ticket on the left."],
      ["first = Ticket(12)","Make a ticket for seat 12. Keep it under the name first."],
      ["second = Ticket(18)","Make a separate ticket for seat 18. The first ticket keeps its own number."],
      ["print(first.seat)","Read the seat on the first ticket. The second ticket is still available."],
    ],
  },
  fix: { python: "class Book:\n    def __init__(self, title):\n        title = title\n\nbook = Book(\"Orbit\")\nprint(book.title)" },
};
