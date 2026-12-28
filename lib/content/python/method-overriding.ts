import type { Topic } from "../../content";

export const pythonMethodOverriding: Topic = {
  guide: {
    category: "OOP",
    tags: "Method overriding,Python",
    description: "A nursery needs a softer doorbell. How can everyone still use the same button?",
    overview: "Overriding gives a child class its own version of a parent method.",
    rule: "Use the same method name and keep the same way of calling it.",
    use: "Override a behavior that really differs.",
    avoid: "Keep inherited behavior when it already fits.",
    why: "The person pressing the button needs only one action.",
    how: "Give the nursery bell its own sound and ring it.",
    mistakes: "A spelling change creates a different method. Check the name on both classes.",
    uses: "An alarm app can choose a different sound for each alert.",
  },
  id: "method-overriding",
  title: "Method overriding",
  realWorld: "A nursery needs a softer doorbell. How can everyone still use the same button?",
  idea: "Use the same method name and keep the same way of calling it.",
  bridge: "",
  predict: { question: "Which word does the nursery bell print?", answer: "Chime" },
  expected: "Chime",
  code: {
    python: [
      ["class Bell:","Define a normal doorbell. It supplies a default sound."],
      ["    def ring(self):","Give the bell a ring action. The caller supplies no extra information."],
      ["        return \"Buzz\"","Send the normal sound back. A plain Bell uses this word."],
      ["class NurseryBell(Bell):","Create a special kind of bell. It inherits from Bell."],
      ["    def ring(self):","Define ring again on the child. Python finds this version first for a nursery bell."],
      ["        return \"Chime\"","Send back the softer sound. Other bells keep their usual sound."],
      ["bell = NurseryBell()","Choose the nursery model. Store the object as bell."],
      ["print(bell.ring())","Ask this bell to ring. Print the sound it returns."],
    ],
  },
  fix: { python: "class Parcel:\n    def speed(self):\n        return \"Standard\"\n\nclass Express(Parcel):\n    def speeds(self):\n        return \"Fast\"\n\nprint(Express().speed())" },
};
