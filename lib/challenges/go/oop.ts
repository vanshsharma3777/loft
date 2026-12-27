import type { Challenge } from "../define";

export default {
  goal: "A robot starts with 3 energy units. Each move costs one unit. Move once and print the energy left.",
  expected: "2",
  meaning: "The robot gains energy when it moves.",
  cause: "The move action adds one to the stored energy. A move should use one unit.",
  hint: "Look inside the move action. Does a move spend energy or add it?",
  steps: [
    "Find the line inside move that changes energy.",
    "Use -= instead of += to take one unit away."
  ],
  avoid: "Check the value before and after one action. A cost should reduce it.",
  broken: `package main
import "fmt"

type Robot struct { energy int }

func (bot *Robot) move() {
    bot.energy += 1
}

func main() {
    bot := Robot{energy: 3}
    bot.move()
    fmt.Println(bot.energy)
}`,
  fixed: `package main
import "fmt"

type Robot struct { energy int }

func (bot *Robot) move() {
    bot.energy -= 1
}

func main() {
    bot := Robot{energy: 3}
    bot.move()
    fmt.Println(bot.energy)
}`
} satisfies Challenge;
