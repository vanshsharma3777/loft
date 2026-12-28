import type { Topic } from "../../content";

export const rustTrack: Topic[] = [
 {
  "id": "strings",
  "title": "Strings",
  "guide": {
   "category": "Basics",
   "tags": "Strings,Rust",
   "description": "A library label needs a title and then a shelf mark.",
   "overview": "A String is text that you own and can grow. A &str is a borrowed view of text.",
   "rule": "Use String when the text must change.",
   "use": "Names, messages and file paths.",
   "avoid": "Fixed text that never changes can stay a &str.",
   "why": "A library label needs a title and then a shelf mark. A String is text that you own and can grow. A &str is a borrowed view of text.",
   "how": "A String is text that you own and can grow. A &str is a borrowed view of text. Use String when the text must change.",
   "mistakes": "Calling push_str needs a mut String.",
   "uses": "Names, messages and file paths."
  },
  "realWorld": "A library label needs a title and then a shelf mark.",
  "idea": "Use String when the text must change.",
  "bridge": "Python text cannot change in place; a mut Rust String can.",
  "predict": {
   "question": "What is printed?",
   "answer": "Dune A1"
  },
  "expected": "Dune A1",
  "code": {
   "rust": [
    [
     "fn main() {",
     "Rust starts running here. The steps sit between the braces."
    ],
    [
     "    let mut label = String::from(\"Dune\");",
     "String::from makes text that label owns. The word mut allows changes."
    ],
    [
     "    label.push_str(\" A1\");",
     "push_str adds text to the end. The label grows."
    ],
    [
     "    println!(\"{label}\");",
     "This prints the label. The braces are replaced by its value."
    ],
    [
     "}",
     "This brace closes the block above. Rust continues after it."
    ]
   ]
  },
  "fix": {
   "rust": "fn main() {\n    let word = String::from(\"Hi\");\n    word.push('!');\n    println!(\"{word}\");\n}"
  }
 },
 {
  "id": "ownership",
  "title": "Ownership",
  "guide": {
   "category": "Ownership",
   "tags": "Ownership,Rust",
   "description": "Only one person should hold the single key to a locker.",
   "overview": "Every value in Rust has one owner. Giving a String to a new name moves it.",
   "rule": "After a move, use the new owner.",
   "use": "It frees memory safely without a garbage collector.",
   "avoid": "Do not clone big values only to silence an error.",
   "why": "Only one person should hold the single key to a locker. Every value in Rust has one owner. Giving a String to a new name moves it.",
   "how": "Every value in Rust has one owner. Giving a String to a new name moves it. After a move, use the new owner.",
   "mistakes": "Using the old name after a move does not compile.",
   "uses": "It frees memory safely without a garbage collector."
  },
  "realWorld": "Only one person should hold the single key to a locker.",
  "idea": "After a move, use the new owner.",
  "bridge": "Python names can share one object; Rust moves a String to one owner.",
  "predict": {
   "question": "What is printed?",
   "answer": "key"
  },
  "expected": "key",
  "code": {
   "rust": [
    [
     "fn main() {",
     "Rust starts running here. The steps sit between the braces."
    ],
    [
     "    let first = String::from(\"key\");",
     "first owns this text. No other name owns it."
    ],
    [
     "    let second = first;",
     "Ownership moves to second. first can no longer be used."
    ],
    [
     "    println!(\"{second}\");",
     "second is the owner now. Printing it shows the text."
    ],
    [
     "}",
     "This brace closes the block above. Rust continues after it."
    ]
   ]
  },
  "fix": {
   "rust": "fn main() {\n    let a = String::from(\"cat\");\n    let b = a;\n    println!(\"{a} {b}\");\n}"
  }
 },
 {
  "id": "slices",
  "title": "Slices",
  "guide": {
   "category": "Ownership",
   "tags": "Slices,Rust",
   "description": "You want to read two pages without copying the whole book.",
   "overview": "A slice borrows a continuous part of a collection. It does not copy the items.",
   "rule": "A range includes its start and stops before its end.",
   "use": "Reading part of a list or a piece of text.",
   "avoid": "Do not slice past the end.",
   "why": "You want to read two pages without copying the whole book. A slice borrows a continuous part of a collection. It does not copy the items.",
   "how": "A slice borrows a continuous part of a collection. It does not copy the items. A range includes its start and stops before its end.",
   "mistakes": "An end index that is too large stops the program.",
   "uses": "Reading part of a list or a piece of text."
  },
  "realWorld": "You want to read two pages without copying the whole book.",
  "idea": "A range includes its start and stops before its end.",
  "bridge": "A Python slice copies a list; a Rust slice only borrows it.",
  "predict": {
   "question": "What is the sum?",
   "answer": "50"
  },
  "expected": "50",
  "code": {
   "rust": [
    [
     "fn main() {",
     "Rust starts running here. The steps sit between the braces."
    ],
    [
     "    let marks = [10, 20, 30, 40];",
     "This array holds four numbers. Counting starts at index 0."
    ],
    [
     "    let middle = &marks[1..3];",
     "The slice borrows indexes 1 and 2. Index 3 is left out."
    ],
    [
     "    println!(\"{}\", middle[0] + middle[1]);",
     "This adds 20 and 30. It prints 50."
    ],
    [
     "}",
     "This brace closes the block above. Rust continues after it."
    ]
   ]
  },
  "fix": {
   "rust": "fn main() {\n    let n = [4, 5, 6];\n    let last = &n[2..4];\n    println!(\"{}\", last[0] + last[1]);\n}"
  }
 },
 {
  "id": "enums",
  "title": "Enums",
  "guide": {
   "category": "Types",
   "tags": "Enums,Rust",
   "description": "A traffic light can only be red or green.",
   "overview": "An enum is a type with a fixed set of choices. match checks which choice you have.",
   "rule": "A match must cover every choice.",
   "use": "Order states, menu choices and directions.",
   "avoid": "Do not use an enum for open-ended values such as names.",
   "why": "A traffic light can only be red or green. An enum is a type with a fixed set of choices. match checks which choice you have.",
   "how": "An enum is a type with a fixed set of choices. match checks which choice you have. A match must cover every choice.",
   "mistakes": "Leaving out a choice does not compile.",
   "uses": "Order states, menu choices and directions."
  },
  "realWorld": "A traffic light can only be red or green.",
  "idea": "A match must cover every choice.",
  "bridge": "Rust makes you handle every choice, which Python does not require.",
  "predict": {
   "question": "What is printed?",
   "answer": "Go"
  },
  "expected": "Go",
  "code": {
   "rust": [
    [
     "enum Light { Red, Green }",
     "This creates a type with two choices. A Light is always one of them."
    ],
    [
     "fn main() {",
     "Rust starts running here. The steps sit between the braces."
    ],
    [
     "    let light = Light::Green;",
     "The :: picks one choice. light is now Green."
    ],
    [
     "    match light {",
     "match compares light with each pattern. Only one arm runs."
    ],
    [
     "        Light::Red => println!(\"Stop\"),",
     "This arm is for Red. It is skipped here."
    ],
    [
     "        Light::Green => println!(\"Go\"),",
     "This arm matches Green. It prints Go."
    ],
    [
     "    }",
     "This brace closes the block above. Rust continues after it."
    ],
    [
     "}",
     "This brace closes the block above. Rust continues after it."
    ]
   ]
  },
  "fix": {
   "rust": "enum Door { Open, Closed }\nfn main() {\n    match Door::Closed {\n        Door::Open => println!(\"Open\"),\n    }\n}"
  }
 },
 {
  "id": "option-and-result",
  "title": "Option and Result",
  "guide": {
   "category": "Types",
   "tags": "Option and Result,Rust",
   "description": "A search may find a price, or find nothing.",
   "overview": "Option is Some value or None. Result is Ok value or an Err that explains a failure.",
   "rule": "Handle both cases before using the value.",
   "use": "Searching, reading files and parsing input.",
   "avoid": "Avoid unwrap when missing data is expected, because it can stop the program.",
   "why": "A search may find a price, or find nothing. Option is Some value or None. Result is Ok value or an Err that explains a failure.",
   "how": "Option is Some value or None. Result is Ok value or an Err that explains a failure. Handle both cases before using the value.",
   "mistakes": "An Option<i32> cannot be added to a number directly.",
   "uses": "Searching, reading files and parsing input."
  },
  "realWorld": "A search may find a price, or find nothing.",
  "idea": "Handle both cases before using the value.",
  "bridge": "Rust uses Option where Python often uses None, and the compiler makes you check it.",
  "predict": {
   "question": "What is printed?",
   "answer": "8"
  },
  "expected": "8",
  "code": {
   "rust": [
    [
     "fn main() {",
     "Rust starts running here. The steps sit between the braces."
    ],
    [
     "    let parsed = \"8\".parse::<i32>();",
     "parse tries to turn text into a number. It gives a Result, because it can fail."
    ],
    [
     "    match parsed {",
     "Check which kind of Result we got. Each case has its own arm."
    ],
    [
     "        Ok(n) => println!(\"{n}\"),",
     "Ok holds the number. It is named n and printed."
    ],
    [
     "        Err(_) => println!(\"bad input\"),",
     "Err means parsing failed. The underscore ignores the details."
    ],
    [
     "    }",
     "This brace closes the block above. Rust continues after it."
    ],
    [
     "}",
     "This brace closes the block above. Rust continues after it."
    ]
   ]
  },
  "fix": {
   "rust": "fn main() {\n    let price: Option<i32> = None;\n    println!(\"{}\", price.unwrap());\n}"
  }
 },
 {
  "id": "traits",
  "title": "Traits",
  "guide": {
   "category": "Types",
   "tags": "Traits,Rust",
   "description": "A dog and a robot can both greet, in their own way.",
   "overview": "A trait lists what a type can do. impl writes that behaviour for one type.",
   "rule": "A type must provide every method the trait requires.",
   "use": "Shared behaviour such as printing and comparing.",
   "avoid": "A trait is not needed for one simple function.",
   "why": "A dog and a robot can both greet, in their own way. A trait lists what a type can do. impl writes that behaviour for one type.",
   "how": "A trait lists what a type can do. impl writes that behaviour for one type. A type must provide every method the trait requires.",
   "mistakes": "An empty impl misses the required method.",
   "uses": "Shared behaviour such as printing and comparing."
  },
  "realWorld": "A dog and a robot can both greet, in their own way.",
  "idea": "A type must provide every method the trait requires.",
  "bridge": "A trait is like an agreed set of methods that Rust checks before running.",
  "predict": {
   "question": "What is printed?",
   "answer": "Woof"
  },
  "expected": "Woof",
  "code": {
   "rust": [
    [
     "trait Speak { fn speak(&self); }",
     "Speak asks for one method. &self borrows the value."
    ],
    [
     "struct Dog;",
     "Dog is a type with no fields. It is enough for this example."
    ],
    [
     "impl Speak for Dog {",
     "This says Dog can Speak. The method goes inside."
    ],
    [
     "    fn speak(&self) { println!(\"Woof\"); }",
     "This is how a Dog speaks. It prints Woof."
    ],
    [
     "}",
     "This brace closes the block above. Rust continues after it."
    ],
    [
     "fn main() {",
     "Rust starts running here. The steps sit between the braces."
    ],
    [
     "    Dog.speak();",
     "Make a Dog and call the method. The line above runs."
    ],
    [
     "}",
     "This brace closes the block above. Rust continues after it."
    ]
   ]
  },
  "fix": {
   "rust": "trait Speak { fn speak(&self); }\nstruct Robot;\nimpl Speak for Robot {}\nfn main() { Robot.speak(); }"
  }
 },
 {
  "id": "generics",
  "title": "Generics",
  "guide": {
   "category": "Types",
   "tags": "Generics,Rust",
   "description": "One box design should hold a number or a word.",
   "overview": "A generic uses a placeholder type, often T. Rust fills it in when the code is used.",
   "rule": "Add a trait bound when T must do something.",
   "use": "Lists, maps and reusable helpers.",
   "avoid": "Use a normal type when only one type is ever needed.",
   "why": "One box design should hold a number or a word. A generic uses a placeholder type, often T. Rust fills it in when the code is used.",
   "how": "A generic uses a placeholder type, often T. Rust fills it in when the code is used. Add a trait bound when T must do something.",
   "mistakes": "Printing T without a Display bound does not compile.",
   "uses": "Lists, maps and reusable helpers."
  },
  "realWorld": "One box design should hold a number or a word.",
  "idea": "Add a trait bound when T must do something.",
  "bridge": "Rust checks generic types before running; Python checks values while running.",
  "predict": {
   "question": "What is printed?",
   "answer": "7"
  },
  "expected": "7",
  "code": {
   "rust": [
    [
     "fn first<T: Copy>(items: &[T]) -> T {",
     "T stands for any type that can be copied. The function returns one T."
    ],
    [
     "    items[0]",
     "This gives back the first item. A final line with no semicolon is the result."
    ],
    [
     "}",
     "This brace closes the block above. Rust continues after it."
    ],
    [
     "fn main() {",
     "Rust starts running here. The steps sit between the braces."
    ],
    [
     "    println!(\"{}\", first(&[7, 8, 9]));",
     "Here T becomes a number. The first item, 7, is printed."
    ],
    [
     "}",
     "This brace closes the block above. Rust continues after it."
    ]
   ]
  },
  "fix": {
   "rust": "fn show<T>(value: T) {\n    println!(\"{value}\");\n}\nfn main() { show(\"hi\"); }"
  }
 },
 {
  "id": "lifetimes",
  "title": "Lifetimes",
  "guide": {
   "category": "Advanced",
   "tags": "Lifetimes,Rust",
   "description": "A librarian hands you a note pointing to one of two books. The book must stay while you read.",
   "overview": "A lifetime says how long a borrowed value stays usable. The name 'a links the inputs to the result.",
   "rule": "A returned borrow cannot outlive the value it points to.",
   "use": "Functions that return part of their input, such as a parser.",
   "avoid": "Return an owned String when the function creates new text.",
   "why": "A librarian hands you a note pointing to one of two books. The book must stay while you read. A lifetime says how long a borrowed value stays usable. The name 'a links the inputs to the result.",
   "how": "A lifetime says how long a borrowed value stays usable. The name 'a links the inputs to the result. A returned borrow cannot outlive the value it points to.",
   "mistakes": "Returning a borrow from two inputs without a lifetime does not compile.",
   "uses": "Functions that return part of their input, such as a parser."
  },
  "realWorld": "A librarian hands you a note pointing to one of two books. The book must stay while you read.",
  "idea": "A returned borrow cannot outlive the value it points to.",
  "bridge": "Python keeps objects alive for you; Rust checks borrows before running.",
  "predict": {
   "question": "What is printed?",
   "answer": "banana"
  },
  "expected": "banana",
  "code": {
   "rust": [
    [
     "fn longer<'a>(a: &'a str, b: &'a str) -> &'a str {",
     "The 'a label links both inputs to the result. The result is usable only while they are."
    ],
    [
     "    if a.len() > b.len() { a } else { b }",
     "Compare the lengths. The longer text is returned."
    ],
    [
     "}",
     "This brace closes the block above. Rust continues after it."
    ],
    [
     "fn main() {",
     "Rust starts running here. The steps sit between the braces."
    ],
    [
     "    println!(\"{}\", longer(\"fig\", \"banana\"));",
     "banana is longer than fig. It is printed."
    ],
    [
     "}",
     "This brace closes the block above. Rust continues after it."
    ]
   ]
  },
  "fix": {
   "rust": "fn first(a: &str, _b: &str) -> &str { a }\nfn main() { println!(\"{}\", first(\"sun\", \"moon\")); }"
  }
 },
 {
  "id": "closures",
  "title": "Closures",
  "guide": {
   "category": "Advanced",
   "tags": "Closures,Rust",
   "description": "A shop applies the same delivery fee to many orders.",
   "overview": "A closure is a small function stored in a name. It can use values from around it.",
   "rule": "Parameters go between the bars.",
   "use": "Filtering, sorting and callbacks.",
   "avoid": "Use a named function when the logic is long.",
   "why": "A shop applies the same delivery fee to many orders. A closure is a small function stored in a name. It can use values from around it.",
   "how": "A closure is a small function stored in a name. It can use values from around it. Parameters go between the bars.",
   "mistakes": "A closure that changes a captured value must be declared mut.",
   "uses": "Filtering, sorting and callbacks."
  },
  "realWorld": "A shop applies the same delivery fee to many orders.",
  "idea": "Parameters go between the bars.",
  "bridge": "A Rust closure is like a Python lambda, but it can hold several lines.",
  "predict": {
   "question": "What is printed?",
   "answer": "25"
  },
  "expected": "25",
  "code": {
   "rust": [
    [
     "fn main() {",
     "Rust starts running here. The steps sit between the braces."
    ],
    [
     "    let fee = 5;",
     "This is the value the closure will use."
    ],
    [
     "    let total = |price: i32| price + fee;",
     "The bars hold the parameter. The closure also reads fee from outside."
    ],
    [
     "    println!(\"{}\", total(20));",
     "Call it with 20. Adding the fee gives 25."
    ],
    [
     "}",
     "This brace closes the block above. Rust continues after it."
    ]
   ]
  },
  "fix": {
   "rust": "fn main() {\n    let mut count = 0;\n    let visit = || count += 1;\n    visit();\n    visit();\n    println!(\"{count}\");\n}"
  }
 },
 {
  "id": "iterators",
  "title": "Iterators",
  "guide": {
   "category": "Advanced",
   "tags": "Iterators,Rust",
   "description": "You want to double each score and add them up.",
   "overview": "An iterator hands out items one at a time. Methods such as map and sum work on that stream.",
   "rule": "Nothing runs until something consumes the iterator.",
   "use": "Processing lists, files and search results.",
   "avoid": "A plain for loop is clearer for complex steps.",
   "why": "You want to double each score and add them up. An iterator hands out items one at a time. Methods such as map and sum work on that stream.",
   "how": "An iterator hands out items one at a time. Methods such as map and sum work on that stream. Nothing runs until something consumes the iterator.",
   "mistakes": "map alone changes nothing until you collect or sum it.",
   "uses": "Processing lists, files and search results."
  },
  "realWorld": "You want to double each score and add them up.",
  "idea": "Nothing runs until something consumes the iterator.",
  "bridge": "Iterators work much like Python generator expressions.",
  "predict": {
   "question": "What is printed?",
   "answer": "12"
  },
  "expected": "12",
  "code": {
   "rust": [
    [
     "fn main() {",
     "Rust starts running here. The steps sit between the braces."
    ],
    [
     "    let scores = [1, 2, 3];",
     "These are the items to visit."
    ],
    [
     "    let total: i32 = scores.iter().map(|n| n * 2).sum();",
     "iter visits each score and map doubles it. sum adds 2, 4 and 6."
    ],
    [
     "    println!(\"{total}\");",
     "This prints the total. It is 12."
    ],
    [
     "}",
     "This brace closes the block above. Rust continues after it."
    ]
   ]
  },
  "fix": {
   "rust": "fn main() {\n    let n = [1, 3, 5];\n    let big = n.iter().filter(|x| **x > 2);\n    println!(\"{}\", big);\n}"
  }
 },
 {
  "id": "modules",
  "title": "Modules",
  "guide": {
   "category": "Advanced",
   "tags": "Modules,Rust",
   "description": "A growing cafe program keeps kitchen code apart from billing code.",
   "overview": "A module groups related items under a name. Items are private unless marked pub.",
   "rule": "Use pub for what outside code may call.",
   "use": "Organizing large projects and hiding details.",
   "avoid": "A tiny program does not need many modules.",
   "why": "A growing cafe program keeps kitchen code apart from billing code. A module groups related items under a name. Items are private unless marked pub.",
   "how": "A module groups related items under a name. Items are private unless marked pub. Use pub for what outside code may call.",
   "mistakes": "Calling a private function from outside its module does not compile.",
   "uses": "Organizing large projects and hiding details."
  },
  "realWorld": "A growing cafe program keeps kitchen code apart from billing code.",
  "idea": "Use pub for what outside code may call.",
  "bridge": "Python modules are files; Rust can also declare a module inside a file.",
  "predict": {
   "question": "What is printed?",
   "answer": "Soup"
  },
  "expected": "Soup",
  "code": {
   "rust": [
    [
     "mod kitchen {",
     "This starts a module named kitchen. Related code goes inside."
    ],
    [
     "    pub fn cook() { println!(\"Soup\"); }",
     "pub lets outside code call cook. It prints Soup."
    ],
    [
     "}",
     "This brace closes the block above. Rust continues after it."
    ],
    [
     "fn main() {",
     "Rust starts running here. The steps sit between the braces."
    ],
    [
     "    kitchen::cook();",
     "The :: reaches into the module. This runs cook."
    ],
    [
     "}",
     "This brace closes the block above. Rust continues after it."
    ]
   ]
  },
  "fix": {
   "rust": "mod bill {\n    fn pay() { println!(\"Paid\"); }\n}\nfn main() { bill::pay(); }"
  }
 },
 {
  "id": "smart-pointers",
  "title": "Smart pointers",
  "guide": {
   "category": "Advanced",
   "tags": "Smart pointers,Rust",
   "description": "Two shelves need to share one catalogue without copying it.",
   "overview": "A smart pointer holds a value and adds a rule. Box owns it on the heap, and Rc lets several names share it.",
   "rule": "Rc::clone adds another owner without copying the value.",
   "use": "Trees, linked structures and shared data in one thread.",
   "avoid": "Do not use Rc when one owner is enough.",
   "why": "Two shelves need to share one catalogue without copying it. A smart pointer holds a value and adds a rule. Box owns it on the heap, and Rc lets several names share it.",
   "how": "A smart pointer holds a value and adds a rule. Box owns it on the heap, and Rc lets several names share it. Rc::clone adds another owner without copying the value.",
   "mistakes": "Moving an Rc leaves the old name unusable, just like a String.",
   "uses": "Trees, linked structures and shared data in one thread."
  },
  "realWorld": "Two shelves need to share one catalogue without copying it.",
  "idea": "Rc::clone adds another owner without copying the value.",
  "bridge": "Python counts shared references automatically; Rust asks you to choose Rc.",
  "predict": {
   "question": "How many owners are printed?",
   "answer": "2"
  },
  "expected": "2",
  "code": {
   "rust": [
    [
     "use std::rc::Rc;",
     "Bring Rc into this file. Rc means reference counted."
    ],
    [
     "fn main() {",
     "Rust starts running here. The steps sit between the braces."
    ],
    [
     "    let a = Rc::new(String::from(\"book\"));",
     "Put the text inside an Rc. a is the first owner."
    ],
    [
     "    let _b = Rc::clone(&a);",
     "This adds a second owner. The text is not copied."
    ],
    [
     "    println!(\"{}\", Rc::strong_count(&a));",
     "Ask how many owners exist. The answer is 2."
    ],
    [
     "}",
     "This brace closes the block above. Rust continues after it."
    ]
   ]
  },
  "fix": {
   "rust": "use std::rc::Rc;\nfn main() {\n    let a = Rc::new(\"map\");\n    let b = a;\n    println!(\"{a} {b}\");\n}"
  }
 },
 {
  "id": "threads",
  "title": "Threads",
  "guide": {
   "category": "Advanced",
   "tags": "Threads,Rust",
   "description": "A kitchen boils water while the main cook keeps working.",
   "overview": "A thread runs code alongside main. join waits for it and gives back its result.",
   "rule": "Join a thread when you need its result.",
   "use": "Servers, downloads and heavy calculations.",
   "avoid": "Very small jobs are faster without a new thread.",
   "why": "A kitchen boils water while the main cook keeps working. A thread runs code alongside main. join waits for it and gives back its result.",
   "how": "A thread runs code alongside main. join waits for it and gives back its result. Join a thread when you need its result.",
   "mistakes": "A thread cannot simply borrow a local value that may disappear.",
   "uses": "Servers, downloads and heavy calculations."
  },
  "realWorld": "A kitchen boils water while the main cook keeps working.",
  "idea": "Join a thread when you need its result.",
  "bridge": "Rust checks shared data at compile time, unlike Python threads.",
  "predict": {
   "question": "What is printed?",
   "answer": "42"
  },
  "expected": "42",
  "code": {
   "rust": [
    [
     "use std::thread;",
     "Bring in the thread tools."
    ],
    [
     "fn main() {",
     "Rust starts running here. The steps sit between the braces."
    ],
    [
     "    let worker = thread::spawn(|| 40 + 2);",
     "spawn starts a new thread. It works out 40 plus 2."
    ],
    [
     "    println!(\"{}\", worker.join().unwrap());",
     "join waits for the thread. unwrap takes the number, which is printed."
    ],
    [
     "}",
     "This brace closes the block above. Rust continues after it."
    ]
   ]
  },
  "fix": {
   "rust": "use std::thread;\nfn main() {\n    let name = String::from(\"tea\");\n    let worker = thread::spawn(|| println!(\"{name}\"));\n    worker.join().unwrap();\n}"
  }
 }
];
