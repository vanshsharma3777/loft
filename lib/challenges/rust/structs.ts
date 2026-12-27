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
  broken: `trait Shape { fn area(&self) -> i32; }
struct Square { side: i32 }
impl Shape for Square {
    fn area(&self) -> i32 { self.side + self.side }
}
fn main() {
    let tile = Square { side: 5 };
    println!("{}", tile.area());
}`,
  fixed: `trait Shape { fn area(&self) -> i32; }
struct Square { side: i32 }
impl Shape for Square {
    fn area(&self) -> i32 { self.side * self.side }
}
fn main() {
    let tile = Square { side: 5 };
    println!("{}", tile.area());
}`
} satisfies Challenge;
