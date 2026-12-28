import type { Topic } from "../../content";

export const pythonTuplesAndSets: Topic = {
  guide: {
    category: "Basics",
    tags: "Tuples and sets,Python",
    description: "Two guests scan the same event pass twice each. How can you count each guest once?",
    overview: "A tuple keeps values in order and holds the same items once made. A set keeps only distinct values.",
    rule: "Use a tuple for a fixed group and a set to remove repeats.",
    use: "Keep a fixed pair of map coordinates in a tuple.",
    avoid: "Keep a list if you need to add more scans later.",
    why: "A scan counts a visit, but a pass identifies a guest.",
    how: "Keep the scans, build a set and count its members.",
    mistakes: "A set has no fixed first item. Do not ask for item zero.",
    uses: "A music app can count different listeners even when they replay a song.",
  },
  id: "tuples-and-sets",
  title: "Tuples and sets",
  realWorld: "Two guests scan the same event pass twice each. How can you count each guest once?",
  idea: "Use a tuple for a fixed group and a set to remove repeats.",
  bridge: "",
  predict: { question: "How many different passes were scanned?", answer: "2" },
  expected: "2",
  code: {
    python: [
      ["scans = (\"A\", \"B\", \"A\", \"B\")","Commas group the four scans into a tuple. Repeated passes still appear here."],
      ["guests = set(scans)","Build a set from the scans. Each pass appears just once in guests."],
      ["print(len(guests))","The function len counts items. Here it counts the passes left after repeats are removed."],
    ],
  },
  fix: { python: "route = (\"Hill\", \"Lake\", \"Hill\", \"Park\")\nprint(len(route))" },
};
