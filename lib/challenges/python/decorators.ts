import type { Challenge } from "../define";

export default {
  goal: "Use the decorator to turn a quiet greeting into HELLO.",
  expected: "HELLO",
  broken: `def loud(function):
    def wrapper():
        return function().upper()
    return wrapper()

@loud
def greet():
    return "hello"

print(greet())`,
  fixed: `def loud(function):
    def wrapper():
        return function().upper()
    return wrapper

@loud
def greet():
    return "hello"

print(greet())`,
  meaning: "Python tries to call text as a function.",
  cause: "The decorator runs wrapper too early and gives the name greet to its text result.",
  hint: "Return the wrapper function without calling it.",
  steps: [
    "Return the wrapper function without calling it.",
    "Replace return wrapper() with return wrapper.",
    "Run the program and check the output."
  ],
  avoid: "Decide whether you need a function to call later or its result right now."
} satisfies Challenge;
