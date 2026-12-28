import type { Challenge } from "../define";

export default {
  goal: "A camera has one charge. Take two pictures and print the charge left without going below zero.",
  expected: "0",
  broken: "class Camera:\n    def __init__(self):\n        self._charge = 1\n    def snap(self):\n        if self._charge >= 0:\n            self._charge -= 1\n    def left(self):\n        return self._charge\ncamera = Camera()\ncamera.snap()\ncamera.snap()\nprint(camera.left())",
  fixed: "class Camera:\n    def __init__(self):\n        self._charge = 1\n    def snap(self):\n        if self._charge > 0:\n            self._charge -= 1\n    def left(self):\n        return self._charge\ncamera = Camera()\ncamera.snap()\ncamera.snap()\nprint(camera.left())",
  meaning: "The camera uses charge when empty.",
  cause: "The check accepts zero.",
  hint: "A picture needs a positive charge.",
  steps: ["A picture needs a positive charge.","Replace \">= 0\" with \"> 0\".","Run the program and check for 0."],
  avoid: "A picture needs a positive charge.",
} satisfies Challenge;
