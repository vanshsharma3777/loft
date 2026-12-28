import type { Challenge } from "../define";

export const rustChallenges: (Challenge & { id: string })[] = [
 {
  "id": "strings",
  "goal": "Add the exclamation mark to the greeting.",
  "expected": "Hi!",
  "meaning": "Calling push_str needs a mut String.",
  "cause": "A String is text that you own and can grow. A &str is a borrowed view of text.",
  "hint": "Make word mutable with mut.",
  "steps": [
   "Read the first error.",
   "Make word mutable with mut.",
   "Run the code again."
  ],
  "avoid": "Use String when the text must change.",
  "broken": "fn main() {\n    let word = String::from(\"Hi\");\n    word.push('!');\n    println!(\"{word}\");\n}",
  "fixed": "fn main() {\n    let mut word = String::from(\"Hi\");\n    word.push('!');\n    println!(\"{word}\");\n}"
 },
 {
  "id": "ownership",
  "goal": "Keep both names usable.",
  "expected": "cat cat",
  "meaning": "Using the old name after a move does not compile.",
  "cause": "Every value in Rust has one owner. Giving a String to a new name moves it.",
  "hint": "Clone the String so each name owns a copy.",
  "steps": [
   "Read the first error.",
   "Clone the String so each name owns a copy.",
   "Run the code again."
  ],
  "avoid": "After a move, use the new owner.",
  "broken": "fn main() {\n    let a = String::from(\"cat\");\n    let b = a;\n    println!(\"{a} {b}\");\n}",
  "fixed": "fn main() {\n    let a = String::from(\"cat\");\n    let b = a.clone();\n    println!(\"{a} {b}\");\n}"
 },
 {
  "id": "slices",
  "goal": "Print the sum of the last two numbers.",
  "expected": "11",
  "meaning": "An end index that is too large stops the program.",
  "cause": "A slice borrows a continuous part of a collection. It does not copy the items.",
  "hint": "The array has indexes 0 to 2.",
  "steps": [
   "Read the first error.",
   "The array has indexes 0 to 2.",
   "Run the code again."
  ],
  "avoid": "A range includes its start and stops before its end.",
  "broken": "fn main() {\n    let n = [4, 5, 6];\n    let last = &n[2..4];\n    println!(\"{}\", last[0] + last[1]);\n}",
  "fixed": "fn main() {\n    let n = [4, 5, 6];\n    let last = &n[1..3];\n    println!(\"{}\", last[0] + last[1]);\n}"
 },
 {
  "id": "enums",
  "goal": "Handle every choice and print Closed.",
  "expected": "Closed",
  "meaning": "Leaving out a choice does not compile.",
  "cause": "An enum is a type with a fixed set of choices. match checks which choice you have.",
  "hint": "Add an arm for the missing choice.",
  "steps": [
   "Read the first error.",
   "Add an arm for the missing choice.",
   "Run the code again."
  ],
  "avoid": "A match must cover every choice.",
  "broken": "enum Door { Open, Closed }\nfn main() {\n    match Door::Closed {\n        Door::Open => println!(\"Open\"),\n    }\n}",
  "fixed": "enum Door { Open, Closed }\nfn main() {\n    match Door::Closed {\n        Door::Open => println!(\"Open\"),\n        Door::Closed => println!(\"Closed\"),\n    }\n}"
 },
 {
  "id": "option-and-result",
  "goal": "Print 0 when there is no price.",
  "expected": "0",
  "meaning": "An Option<i32> cannot be added to a number directly.",
  "cause": "Option is Some value or None. Result is Ok value or an Err that explains a failure.",
  "hint": "None cannot be unwrapped. Give a fallback.",
  "steps": [
   "Read the first error.",
   "None cannot be unwrapped. Give a fallback.",
   "Run the code again."
  ],
  "avoid": "Handle both cases before using the value.",
  "broken": "fn main() {\n    let price: Option<i32> = None;\n    println!(\"{}\", price.unwrap());\n}",
  "fixed": "fn main() {\n    let price: Option<i32> = None;\n    println!(\"{}\", price.unwrap_or(0));\n}"
 },
 {
  "id": "traits",
  "goal": "Give Robot the missing method.",
  "expected": "Beep",
  "meaning": "An empty impl misses the required method.",
  "cause": "A trait lists what a type can do. impl writes that behaviour for one type.",
  "hint": "Add speak inside the impl block.",
  "steps": [
   "Read the first error.",
   "Add speak inside the impl block.",
   "Run the code again."
  ],
  "avoid": "A type must provide every method the trait requires.",
  "broken": "trait Speak { fn speak(&self); }\nstruct Robot;\nimpl Speak for Robot {}\nfn main() { Robot.speak(); }",
  "fixed": "trait Speak { fn speak(&self); }\nstruct Robot;\nimpl Speak for Robot {\n    fn speak(&self) { println!(\"Beep\"); }\n}\nfn main() { Robot.speak(); }"
 },
 {
  "id": "generics",
  "goal": "Allow show to print any value that supports it.",
  "expected": "hi",
  "meaning": "Printing T without a Display bound does not compile.",
  "cause": "A generic uses a placeholder type, often T. Rust fills it in when the code is used.",
  "hint": "Tell Rust that T can be displayed.",
  "steps": [
   "Read the first error.",
   "Tell Rust that T can be displayed.",
   "Run the code again."
  ],
  "avoid": "Add a trait bound when T must do something.",
  "broken": "fn show<T>(value: T) {\n    println!(\"{value}\");\n}\nfn main() { show(\"hi\"); }",
  "fixed": "fn show<T: std::fmt::Display>(value: T) {\n    println!(\"{value}\");\n}\nfn main() { show(\"hi\"); }"
 },
 {
  "id": "lifetimes",
  "goal": "Make the function compile and print the first word.",
  "expected": "sun",
  "meaning": "Returning a borrow from two inputs without a lifetime does not compile.",
  "cause": "A lifetime says how long a borrowed value stays usable. The name 'a links the inputs to the result.",
  "hint": "Label the input that the result borrows from.",
  "steps": [
   "Read the first error.",
   "Label the input that the result borrows from.",
   "Run the code again."
  ],
  "avoid": "A returned borrow cannot outlive the value it points to.",
  "broken": "fn first(a: &str, _b: &str) -> &str { a }\nfn main() { println!(\"{}\", first(\"sun\", \"moon\")); }",
  "fixed": "fn first<'a>(a: &'a str, _b: &str) -> &'a str { a }\nfn main() { println!(\"{}\", first(\"sun\", \"moon\")); }"
 },
 {
  "id": "closures",
  "goal": "Count two visits.",
  "expected": "2",
  "meaning": "A closure that changes a captured value must be declared mut.",
  "cause": "A closure is a small function stored in a name. It can use values from around it.",
  "hint": "The closure changes count, so it must be mut.",
  "steps": [
   "Read the first error.",
   "The closure changes count, so it must be mut.",
   "Run the code again."
  ],
  "avoid": "Parameters go between the bars.",
  "broken": "fn main() {\n    let mut count = 0;\n    let visit = || count += 1;\n    visit();\n    visit();\n    println!(\"{count}\");\n}",
  "fixed": "fn main() {\n    let mut count = 0;\n    let mut visit = || count += 1;\n    visit();\n    visit();\n    println!(\"{count}\");\n}"
 },
 {
  "id": "iterators",
  "goal": "Print how many numbers are above 2.",
  "expected": "2",
  "meaning": "map alone changes nothing until you collect or sum it.",
  "cause": "An iterator hands out items one at a time. Methods such as map and sum work on that stream.",
  "hint": "Consume the iterator with count.",
  "steps": [
   "Read the first error.",
   "Consume the iterator with count.",
   "Run the code again."
  ],
  "avoid": "Nothing runs until something consumes the iterator.",
  "broken": "fn main() {\n    let n = [1, 3, 5];\n    let big = n.iter().filter(|x| **x > 2);\n    println!(\"{}\", big);\n}",
  "fixed": "fn main() {\n    let n = [1, 3, 5];\n    let big = n.iter().filter(|x| **x > 2);\n    println!(\"{}\", big.count());\n}"
 },
 {
  "id": "modules",
  "goal": "Let main call the function.",
  "expected": "Paid",
  "meaning": "Calling a private function from outside its module does not compile.",
  "cause": "A module groups related items under a name. Items are private unless marked pub.",
  "hint": "Mark pay as public.",
  "steps": [
   "Read the first error.",
   "Mark pay as public.",
   "Run the code again."
  ],
  "avoid": "Use pub for what outside code may call.",
  "broken": "mod bill {\n    fn pay() { println!(\"Paid\"); }\n}\nfn main() { bill::pay(); }",
  "fixed": "mod bill {\n    pub fn pay() { println!(\"Paid\"); }\n}\nfn main() { bill::pay(); }"
 },
 {
  "id": "smart-pointers",
  "goal": "Keep both owners usable.",
  "expected": "map map",
  "meaning": "Moving an Rc leaves the old name unusable, just like a String.",
  "cause": "A smart pointer holds a value and adds a rule. Box owns it on the heap, and Rc lets several names share it.",
  "hint": "Share ownership with Rc::clone.",
  "steps": [
   "Read the first error.",
   "Share ownership with Rc::clone.",
   "Run the code again."
  ],
  "avoid": "Rc::clone adds another owner without copying the value.",
  "broken": "use std::rc::Rc;\nfn main() {\n    let a = Rc::new(\"map\");\n    let b = a;\n    println!(\"{a} {b}\");\n}",
  "fixed": "use std::rc::Rc;\nfn main() {\n    let a = Rc::new(\"map\");\n    let b = Rc::clone(&a);\n    println!(\"{a} {b}\");\n}"
 },
 {
  "id": "threads",
  "goal": "Give the thread its own copy of the name.",
  "expected": "tea",
  "meaning": "A thread cannot simply borrow a local value that may disappear.",
  "cause": "A thread runs code alongside main. join waits for it and gives back its result.",
  "hint": "Use move so the thread owns name.",
  "steps": [
   "Read the first error.",
   "Use move so the thread owns name.",
   "Run the code again."
  ],
  "avoid": "Join a thread when you need its result.",
  "broken": "use std::thread;\nfn main() {\n    let name = String::from(\"tea\");\n    let worker = thread::spawn(|| println!(\"{name}\"));\n    worker.join().unwrap();\n}",
  "fixed": "use std::thread;\nfn main() {\n    let name = String::from(\"tea\");\n    let worker = thread::spawn(move || println!(\"{name}\"));\n    worker.join().unwrap();\n}"
 }
];
