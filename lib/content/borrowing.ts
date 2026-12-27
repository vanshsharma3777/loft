import type { Topic } from "../content";

export const borrowing: Topic = {
  guide: {
    category: "Memory",
    tags: "Rust,References,Ownership,Borrowing",

    description:
      "Learn how to let another part of your program use a value without taking ownership or creating an unnecessary copy.",

    overview:
      "Imagine you own a book and lend it to a friend. Your friend can read the book, but it still belongs to you. Borrowing in Rust works in a similar way. Every value has an owner, which is the variable responsible for that value. When another part of your program needs to use that value, you can lend it a reference instead of transferring ownership. A reference is created using the & symbol. It provides access to the original value without becoming its owner. This means you can pass data to functions, read large strings or inspect collections without unnecessarily copying or transferring the original data.",

    rule:
      "Rust follows strict rules when borrowing values to prevent unsafe memory access. You can create multiple immutable references (&value) to read the same data at the same time. However, while an immutable reference is actively being used, you cannot modify that value. If you need to modify borrowed data, you can use a mutable reference (&mut value). Rust allows only one active mutable reference at a time, and it cannot coexist with other active references to the same data. These rules ensure that different parts of your program cannot accidentally interfere with each other.",

    use:
      "Use borrowing whenever another function or part of your program needs to access existing data without becoming its owner. For example, imagine you have a large String containing a document. A function that counts its words only needs to read the text, not own or modify it. You can pass a reference to that function instead of transferring ownership or creating another copy. Borrowing is particularly useful when working with large strings, vectors, structures and function arguments.",

    avoid:
      "Borrowing is not always the right choice. If another part of your program needs to own an independent value that it can store and modify separately, you may need to transfer ownership or create a clone. Also, do not try to modify a value while an active immutable reference to it is still being used. Rust prevents this because changing the original data could make what another part of the program is reading inconsistent. Choose the ownership approach based on what the other part of your program actually needs.",

    why:
      "Imagine you create a greeting message containing the text Hello Rust! You want to pass this greeting to another function that prints it. One approach would be to create another copy of the entire String and pass that copy to the function. But what if the String contains thousands of lines of text? Creating unnecessary copies consumes additional memory. Borrowing solves this problem by allowing the function to access the original String through a reference. However, there is another important problem: what happens if one part of your program changes the String while another part is reading it? Rust prevents conflicting access at compile time. This makes borrowing useful not only for avoiding unnecessary copies but also for writing memory-safe programs.",

    how:
      "Start by creating a mutable String using let mut s = String::from(\"hi\"). The mut keyword allows you to modify the text. Next, use s.push_str(\"!\") to add an exclamation mark. The greeting now contains hi!. Once you have finished modifying it, create a reference using let view = &s. The & symbol allows view to access the original String without taking ownership. You can now print the greeting using println!(\"{}\", view). Notice that s still owns the original String. The variable view only provides access to it. Experiment by creating another immutable reference and printing through both references. Then try modifying s while a reference is still being used. Observe how Rust's compiler prevents conflicting access.",

    mistakes:
      "A common beginner mistake is thinking that creating a reference transfers ownership. It does not. The original variable remains responsible for the value. Another mistake is confusing & with &mut. The & symbol creates an immutable reference, which allows reading, while &mut creates a mutable reference, which allows modification. Beginners also sometimes create a reference and then try to modify the original value before the reference's last use. Rust rejects this because it does not allow conflicting active access. Remember that multiple immutable references can coexist, but an active mutable reference must have exclusive access. Also, references cannot outlive the data they point to. Rust checks these rules at compile time rather than waiting for a memory error to happen at runtime.",

    uses:
      "Borrowing is used throughout real-world Rust applications. A text editor can pass a reference to a large document to a word-counting function without copying the entire document. A web server can pass references to request data between functions. A game engine can allow different functions to inspect object information without repeatedly copying it. Database applications can read records through references, and functions can inspect vectors without taking ownership of them. Borrowing helps Rust applications use memory efficiently while maintaining strict memory-safety guarantees."
  },

  id: "borrowing",
  title: "Borrowing",
  realWorld: "Reading a shared string without transferring ownership",

  code: {
    rust: [
      [
        "fn main() {",
        "Every Rust program starts executing from the main function. Think of main as the starting point of your program. All the instructions we write inside these curly braces will be executed when the program runs."
      ],
      [
        "    let mut s = String::from(\"hi\");",
        "Create a String containing the text hi and store it in a variable named s. The String type stores text that can grow or change while the program runs. The mut keyword tells Rust that we are allowed to modify this variable. For now, s is the owner of this String."
      ],
      [
        "    s.push_str(\"!\");",
        "The push_str method adds more text to the end of an existing String. Here, we add an exclamation mark. Our original text hi becomes hi!. Notice that we are modifying the original String rather than creating a new one. We finish modifying it before allowing another part of the program to borrow it."
      ],
      [
        "    let view = &s;",
        "This is where borrowing happens. The & symbol creates a reference to the String owned by s. We store that reference in a new variable named view. The important thing is that view does not own the String or create another copy. It simply provides access to the original text. The variable s remains the owner, while view can read the same String."
      ],
      [
        "    println!(\"{}\", view);",
        "Print the contents of the String using the reference stored in view. We do not need to access the original variable directly because the reference gives us access to the same data. The output is hi!. Notice that borrowing allowed us to use the String without transferring its ownership."
      ],
      [
        "}",
        "The main function ends here. The program finishes, and Rust automatically cleans up the memory owned by s. The reference view does not need to free anything because it never owned the String."
      ]
    ]
  },

  bridge:
    "In Python, multiple variables can refer to the same mutable object, and changes made through one reference can be visible through another. Rust takes a stricter approach: it checks how data is borrowed and prevents conflicting access at compile time. This helps prevent problems such as modifying data while another part of the program is reading it.",

  predict: {
    question:
      "After creating view = &s, what does println!(\"{}\", view) display? Does view contain a separate copy of the String or refer to the original value?",

    answer:
      "The output is hi!. The variable view contains a reference to the original String owned by s. It does not create a separate copy or take ownership. Both variables provide access to the same underlying text."
  },

  fix: {
    rust:
      "fn main() {\n    let mut s = String::from(\"hi\");\n    let view = &s;\n    s.push_str(\"!\");\n    println!(\"{}\", view);\n}"
  },

  expected: "hi!"
};
