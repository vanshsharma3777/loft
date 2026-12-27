import type { Challenge } from "../define";

export default {
  goal: "Serve two colors in order from one generator. Print red and then blue on separate lines.",
  expected: "red\nblue",
  broken: `def colors():
    yield "red"
    yield "blue"

palette = colors()
print(next(palette))
print(next(colors()))`,
  fixed: `def colors():
    yield "red"
    yield "blue"

palette = colors()
print(next(palette))
print(next(palette))`,
  meaning: "Both requests return red.",
  cause: "The second call makes another generator that starts at the first color.",
  hint: "Use the existing palette for both requests.",
  steps: [
    "Use the existing palette for both requests.",
    "Replace next(colors()) with next(palette).",
    "Run the program and check the output."
  ],
  avoid: "Create the generator once and keep it until you finish reading its values."
} satisfies Challenge;
