import type { Challenge } from "../define";

export default {
  goal: "Use the square’s side of 5 to print its area.",
  expected: "25",
  meaning: "The program prints 10.",
  cause: "The area method adds two sides.",
  hint: "Check the calculation in the area method. A square covers five rows of five units.",
  avoid: "Test a square with a side of one. Its area should be one.",
  steps: [
    "Check the calculation in the area method. A square covers five rows of five units.",
    "Replace side + with side *.",
    "Run the program and check that it prints 25."
  ],
  broken: `package main
import "fmt"
type Shape interface { Area() int }
type Square struct { side int }
func (s Square) Area() int { return s.side + s.side }
func main() {
    var tile Shape = Square{side: 5}
    fmt.Println(tile.Area())
}`,
  fixed: `package main
import "fmt"
type Shape interface { Area() int }
type Square struct { side int }
func (s Square) Area() int { return s.side * s.side }
func main() {
    var tile Shape = Square{side: 5}
    fmt.Println(tile.Area())
}`
} satisfies Challenge;
