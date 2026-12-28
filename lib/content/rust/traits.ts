import type { Topic } from "../../content";

export const rustTraits: Topic = {
  id: "traits",
  title: "Traits",
  guide: {
    category: "Types",
    tags: "Traits,Rust",
    description: "A game needs each animal to make its own sound. How can it ask every animal to speak?",
    overview: "A trait describes actions that a type can provide. An impl block supplies the actual steps for one type.",
    rule: "A type must provide every method the trait requires.",
    use: "Shared behaviour such as printing and comparing.",
    avoid: "A trait is not needed for one simple function.",
    why: "Abstraction means callers only need the action’s name. Polymorphism lets different types answer the same request in their own ways.",
    how: "Declare Speak, give Dog its version and call the method.",
    mistakes: "An empty impl misses the required method.",
    uses: "A game can ask a dog and a cat to speak without making either one a child of the other.",
  },
  realWorld: "A game needs each animal to make its own sound. How can it ask every animal to speak?",
  idea: "A type must provide every method the trait requires.",
  bridge: "A trait is like an agreed set of methods that Rust checks before running.",
  predict: {"question":"Which sound appears?","answer":"Woof"},
  expected: "Woof",
  code: {
    rust: [
      ["trait Speak { fn speak(&self); }", "Speak asks for one method. &self borrows the value."],
      ["struct Dog;", "Dog is a type with no fields. It is enough for this example."],
      ["impl Speak for Dog {", "This says Dog can Speak. The method goes inside."],
      ["    fn speak(&self) { println!(\"Woof\"); }", "This is how a Dog speaks. It prints Woof."],
      ["}", "This brace closes the block above. Rust continues after it."],
      ["fn main() {", "Rust starts running here. The steps sit between the braces."],
      ["    Dog.speak();", "Make a Dog and call the method. The line above runs."],
      ["}", "Close the main function. The program ends here."],
    ],
  },
  fix: { rust: "trait Speak { fn speak(&self); }\nstruct Robot;\nimpl Speak for Robot {}\nfn main() { Robot.speak(); }" },
};
