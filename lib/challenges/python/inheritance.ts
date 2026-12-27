import type { Challenge } from "../define";

export default {
  goal: "Make a kitten inherit the feed method from Pet and print Fed.",
  expected: "Fed",
  broken: `class Pet:
    def feed(self):
        return "Fed"

class Kitten:
    pass

print(Kitten().feed())`,
  fixed: `class Pet:
    def feed(self):
        return "Fed"

class Kitten(Pet):
    pass

print(Kitten().feed())`,
  meaning: "Python cannot find feed on Kitten.",
  cause: "Kitten has no parent that provides feed. The word pass leaves its body empty.",
  hint: "Put Pet in the parentheses after Kitten.",
  steps: [
    "Put Pet in the parentheses after Kitten.",
    "Replace class Kitten: with class Kitten(Pet):.",
    "Run the program and check the output."
  ],
  avoid: "Check the parent list before copying a missing method."
} satisfies Challenge;
