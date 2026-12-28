import type { Topic } from "../../content";

export const pythonGenerators: Topic = {
  guide: {
    category: "Advanced",
    tags: "Generators,Python",
    description: "A desk hands out numbered tokens one at a time. How can it remember the next number between requests?",
    overview: "A generator produces one value at a time. It pauses at yield and remembers where to continue.",
    rule: "Use next on the same generator for each request.",
    use: "Generate values as you need them.",
    avoid: "Use a list if you need to jump to any item.",
    why: "The desk can wait between visitors without losing its place.",
    how: "Ask twice and watch the number change between pauses.",
    mistakes: "Creating a new generator for every visitor starts the count over. This example only has two tokens.",
    uses: "A reader can process a large file one line at a time.",
  },
  id: "generators",
  title: "Generators",
  realWorld: "A desk hands out numbered tokens one at a time. How can it remember the next number between requests?",
  idea: "Use next on the same generator for each request.",
  bridge: "",
  predict: { question: "What number appears on the second line?", answer: "11" },
  expected: "11",
  code: {
    python: [
      ["def tokens(start):","Define a generator that accepts a starting number. Its yield steps let it pause."],
      ["    number = start","Copy the starting value. This runs on the first request."],
      ["    yield number","Give the first number to the caller. Pause here with the number saved."],
      ["    number += 1","Resume after the first pause. Add one for the next visitor."],
      ["    yield number","Give out the new number. Pause again before the function ends."],
      ["queue = tokens(10)","Prepare a generator starting at ten. Its steps have not run yet."],
      ["print(next(queue))","Request a token and print it. The generator pauses at the first yield."],
      ["print(next(queue))","Ask the same generator again. Print the token from the second yield."],
    ],
  },
  fix: { python: "def colors():\n    yield \"red\"\n    yield \"blue\"\n\npalette = colors()\nprint(next(palette))\nprint(next(colors()))" },
};
