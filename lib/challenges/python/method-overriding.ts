import type { Challenge } from "../define";

export default {
  goal: "Make an express parcel report Fast instead of Standard.",
  expected: "Fast",
  broken: `class Parcel:
    def speed(self):
        return "Standard"

class Express(Parcel):
    def speeds(self):
        return "Fast"

print(Express().speed())`,
  fixed: `class Parcel:
    def speed(self):
        return "Standard"

class Express(Parcel):
    def speed(self):
        return "Fast"

print(Express().speed())`,
  meaning: "The parcel reports Standard.",
  cause: "The child adds speeds while the caller still asks for speed.",
  hint: "Match the parent method name exactly.",
  steps: [
    "Match the parent method name exactly.",
    "Replace def speeds(self): with def speed(self):.",
    "Run the program and check the output."
  ],
  avoid: "Test the child through the same call used for its parent."
} satisfies Challenge;
