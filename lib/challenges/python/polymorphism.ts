import type { Challenge } from "../define";

export default {
  goal: "Use both instruments through play and print Ping Boom.",
  expected: "Ping Boom",
  broken: `class Triangle:
    def sound(self):
        return "Ping"

class Drum:
    def sound(self):
        return "Boom"

def play(instrument):
    return Triangle().sound()

print(play(Triangle()), play(Drum()))`,
  fixed: `class Triangle:
    def sound(self):
        return "Ping"

class Drum:
    def sound(self):
        return "Boom"

def play(instrument):
    return instrument.sound()

print(play(Triangle()), play(Drum()))`,
  meaning: "Both instruments make the same sound.",
  cause: "The function creates a triangle even when it receives a drum.",
  hint: "Ask the instrument passed to play for its sound.",
  steps: [
    "Ask the instrument passed to play for its sound.",
    "Replace Triangle().sound() with instrument.sound().",
    "Run the program and check the output."
  ],
  avoid: "Try the same function with two objects that give different answers."
} satisfies Challenge;
