import type { Challenge } from "../define";

export default {
  goal: "Divide the cost among the guests. If nobody arrives, print No guests.",
  expected: "No guests",
  broken: `guests = 0
try:
    print(90 // guests)
except ValueError:
    print("No guests")`,
  fixed: `guests = 0
try:
    print(90 // guests)
except ZeroDivisionError:
    print("No guests")`,
  meaning: "The program stops instead of printing the message.",
  cause: "Dividing by zero raises ZeroDivisionError, which the current handler misses.",
  hint: "Catch the error raised by division by zero.",
  steps: [
    "Catch the error raised by division by zero.",
    "Replace except ValueError: with except ZeroDivisionError:.",
    "Run the program and check the output."
  ],
  avoid: "Check which operation can fail before choosing the exception name."
} satisfies Challenge;
