import type { Topic } from "../../content";

export const structsTraits: Topic = {
  guide: {
    category: "Program structure",
    tags: "Structs,Fields,Methods,Impl,Traits,Composition",
    description: "Learn how Rust uses structs to group related data into custom types and traits to define shared behavior that different types can implement. Structs help organize data, while traits describe common behavior and allow different types to provide their own implementations. Together, they provide a flexible way to build reusable and maintainable programs.",
    overview: "Imagine building a user management system. Every user has information such as a name, email address, and age. Instead of creating separate variables for every user property, you can group related information into a single structure. Rust provides structs for this purpose. A struct is a custom data type that groups multiple fields under one name. Rust provides three main kinds of structs: named-field structs, tuple structs, and unit structs. However, applications do more than store information. Different types may also need to perform similar operations. For example, an email notification service and an SMS notification service both need to send messages, even though their internal implementations are different. Rust uses traits to describe this shared behavior. A trait defines a set of method signatures that implementing types must provide. Unlike Go interfaces, Rust traits are explicitly implemented using the impl TraitName for TypeName syntax. Structs organize data, methods define behavior associated with types, and traits allow different types to provide a common set of behavior.",
    rule: "Start by defining a struct using the struct keyword. Inside its body, declare the fields that represent the data belonging to that type. You can create instances using struct literals and access their fields using the dot operator. Rust also supports tuple structs, which store values without named fields, and unit structs, which contain no fields. To associate methods with a struct, use an impl block. Methods can borrow the current instance using &self, borrow it mutably using &mut self, or take ownership using self. To define shared behavior, use the trait keyword and declare the required method signatures. Implement a trait for a struct using impl TraitName for StructName and provide the required method implementations. A function can accept a trait through impl Trait or dyn Trait and work with different types that implement the same behavior.",
    use: "Use structs when you need to represent entities containing related data, such as users, products, orders, payments, and configuration settings. Use methods when behavior naturally belongs to a particular type. Traits are useful when multiple types need to provide the same behavior through different implementations. For example, an application might support email, SMS, and push notifications through a common notification trait. Traits also help separate application logic from implementation details, making code easier to test, extend, and maintain. They are particularly useful when building APIs, database abstractions, storage systems, payment integrations, and reusable libraries.",
    avoid: "Do not create a separate trait for every struct without a meaningful reason. A trait should represent behavior that the application actually needs to abstract or share. Avoid adding unnecessary methods to traits because every implementing type must provide the required methods unless they have default implementations. Also, do not confuse Rust traits with structs. Structs store data, while traits define behavior. Be careful when choosing between &self, &mut self, and self because they have different ownership and borrowing implications. Finally, remember that Rust does not use traditional class-based inheritance. It uses composition, traits, and other language features to achieve code reuse and abstraction.",
    why: "Consider building a notification system for an application. Initially, the application only supports email notifications. You create an EmailNotifier struct containing the recipient's email address and define a method that sends a message. Later, the application needs to support SMS notifications as well. Without a common abstraction, you might end up writing separate functions for every notification type. Instead, define a Notifier trait containing a send method. Both EmailNotifier and SMSNotifier can implement this trait and provide their own behavior. Now, a single function can accept any type that implements Notifier and send notifications without knowing whether the underlying implementation uses email or SMS. This makes the application easier to extend because adding another notification type does not require rewriting the existing notification-handling logic.",
    how: "Start by defining a User struct with fields for the user's name, email address, and age. Create an instance using a struct literal and access its fields using dot notation. Next, define an impl block for User and add methods using &self or &mut self depending on whether they need to modify the instance. Define a trait named Notifier and declare a send method inside it. Now create an EmailNotifier struct and implement the Notifier trait for it. Define another struct named SMSNotifier and implement the same trait with its own send behavior. Finally, create a function that accepts a reference to any type implementing Notifier using &impl Notifier. Pass either an EmailNotifier or an SMSNotifier to this function. The function can call send without knowing which concrete type it received. This demonstrates how structs represent data, methods provide behavior, and traits allow different implementations to work through a shared contract.",
    mistakes: "A common beginner mistake is confusing a struct with a trait. A struct stores data, whereas a trait defines behavior that types can implement. Another mistake is forgetting to implement all required trait methods. Rust checks trait implementations at compile time, so a missing or incorrectly defined method results in a compilation error. Beginners also sometimes confuse &self with &mut self. An immutable reference allows reading the instance, while a mutable reference allows modifying it. Another issue is assuming that traits work exactly like Go interfaces. Rust requires explicit trait implementations using impl TraitName for TypeName. Finally, remember that Rust uses ownership and borrowing rules, so passing values, references, and mutable references can have different effects on how data is used.",
    uses: "Structs and traits are used throughout Rust applications. Web servers use structs to represent requests, responses, users, and configuration. Database applications use structs to represent records and traits to abstract database operations. Payment systems use traits to support multiple payment providers through a common contract. Storage applications can define traits for local storage, cloud storage, and other implementations. Testing frameworks use traits to replace real dependencies with mock implementations. Rust libraries also use traits extensively for formatting, iteration, error handling, conversion, and other common operations. Understanding structs and traits is essential for designing modular Rust applications and building maintainable systems."
  },
  id: "structs",
  title: "Structs and Traits",
  realWorld: "Imagine a notification system that supports email and SMS. Both notification services have different information and different ways of sending messages, but they share one responsibility: delivering a notification. Structs represent the information required by each service, while a trait defines the common send behavior. Each notification service implements the trait with its own logic. A single function can then work with either service without needing to know its internal implementation.",
  code: {
    rust: [
      [
        "// Define a struct",
        "A struct groups related data into a single custom data type. Rust provides named-field structs, tuple structs, and unit structs."
      ],
      [
        "struct User {",
        "Declare a custom type named User using the struct keyword. This is a named-field struct because its fields have individual names."
      ],
      [
        "    name: String,",
        "Declare a field named name with the String type. It stores the user's name. String is an owned, growable string type."
      ],
      [
        "    email: String,",
        "Declare another String field named email. It stores the user's email address."
      ],
      [
        "    age: u32,",
        "Declare an unsigned 32-bit integer field named age. It stores the user's age."
      ],
      [
        "}",
        "Close the User struct definition. The custom data type is now available for creating User values."
      ],
      [
        "// Define methods using impl",
        "An impl block allows you to define methods associated with a particular type."
      ],
      [
        "impl User {",
        "Start an implementation block for the User struct. Methods defined inside this block belong to User."
      ],
      [
        "    fn introduce(&self) {",
        "Define a method named introduce. The &self parameter borrows the current User instance immutably, allowing the method to read its fields without taking ownership."
      ],
      [
        "        println!(\"Hello, my name is {} and I am {} years old.\", self.name, self.age);",
        "Access the name and age fields through self and display them. self refers to the current instance."
      ],
      [
        "    }",
        "Close the introduce method."
      ],
      [
        "    fn update_email(&mut self, email: String) {",
        "Define another method named update_email. The &mut self parameter borrows the current instance mutably, allowing the method to modify its fields."
      ],
      [
        "        self.email = email;",
        "Replace the existing email field with the new email value. The assignment moves the owned String into the field."
      ],
      [
        "    }",
        "Close the update_email method."
      ],
      [
        "}",
        "Close the impl block. User now has two associated methods."
      ],
      [
        "// Define a trait",
        "A trait describes behavior that implementing types must provide. It is similar in purpose to an interface in some other languages."
      ],
      [
        "trait Notifier {",
        "Declare a trait named Notifier. It describes the behavior expected from a notification service."
      ],
      [
        "    fn send(&self, message: &str);",
        "Declare a method signature named send. It borrows the current instance immutably and accepts a string slice as the message. Implementing types must provide this method unless the trait defines a default implementation."
      ],
      [
        "}",
        "Close the Notifier trait definition."
      ],
      [
        "// Define EmailNotifier",
        "Create a struct that represents an email notification service."
      ],
      [
        "struct EmailNotifier {",
        "Declare a struct named EmailNotifier."
      ],
      [
        "    recipient: String,",
        "Declare a String field named recipient. It stores the email address where the notification should be delivered."
      ],
      [
        "}",
        "Close the EmailNotifier struct definition."
      ],
      [
        "// Implement Notifier for EmailNotifier",
        "A type implements a trait by providing the behavior declared by that trait."
      ],
      [
        "impl Notifier for EmailNotifier {",
        "Start implementing the Notifier trait for EmailNotifier. The syntax explicitly connects this struct with the trait."
      ],
      [
        "    fn send(&self, message: &str) {",
        "Provide the implementation of the send method declared in Notifier. Its method signature must match the trait declaration."
      ],
      [
        "        println!(\"Email to {}: {}\", self.recipient, message);",
        "Access the recipient field and display the email notification. This represents the email-specific implementation of the shared send behavior."
      ],
      [
        "    }",
        "Close the send method."
      ],
      [
        "}",
        "Close the trait implementation. EmailNotifier now implements Notifier."
      ],
      [
        "// Define SMSNotifier",
        "Another struct can implement the same trait while providing different behavior."
      ],
      [
        "struct SMSNotifier {",
        "Declare a struct named SMSNotifier. It represents an SMS notification service."
      ],
      [
        "    phone: String,",
        "Declare a String field named phone. It stores the recipient's phone number."
      ],
      [
        "}",
        "Close the SMSNotifier struct definition."
      ],
      [
        "// Implement Notifier for SMSNotifier",
        "Implement the same Notifier trait for another struct."
      ],
      [
        "impl Notifier for SMSNotifier {",
        "Start implementing the Notifier trait for SMSNotifier."
      ],
      [
        "    fn send(&self, message: &str) {",
        "Provide the required send method. Its signature matches the method declared in the Notifier trait."
      ],
      [
        "        println!(\"SMS to {}: {}\", self.phone, message);",
        "Access the phone field and display the SMS notification. This is the SMS-specific implementation of send."
      ],
      [
        "    }",
        "Close the send method."
      ],
      [
        "}",
        "Close the trait implementation. Both EmailNotifier and SMSNotifier now implement Notifier."
      ],
      [
        "// Use a trait as a function parameter",
        "Traits allow functions to work with different types that implement the same behavior."
      ],
      [
        "fn send_notification(n: &impl Notifier, message: &str) {",
        "Define a function that accepts a reference to any type implementing Notifier. The impl Notifier syntax is a form of static dispatch."
      ],
      [
        "    n.send(message);",
        "Call the send method through the trait. Rust uses the concrete type's implementation of send."
      ],
      [
        "}",
        "Close the send_notification function. It can now work with multiple notification implementations."
      ],
      [
        "fn main() {",
        "Define the main function, which is the entry point of the Rust program."
      ],
      [
        "    let mut user = User {",
        "Create a mutable User instance. The mut keyword is required because we will modify the user's email later."
      ],
      [
        "        name: String::from(\"Vansh\"),",
        "Initialize the name field."
      ],
      [
        "        email: String::from(\"vansh@example.com\"),",
        "Initialize the email field."
      ],
      [
        "        age: 21,",
        "Initialize the age field."
      ],
      [
        "    };",
        "Complete the User instance creation."
      ],
      [
        "    println!(\"{}\", user.name);",
        "Access and print the name field of the user. The println! macro displays formatted output."
      ],
      [
        "    user.introduce();",
        "Call the introduce method. Rust automatically supplies a reference to user as the self parameter."
      ],
      [
        "    user.update_email(String::from(\"new@example.com\"));",
        "Call update_email with a new owned String. Because the method requires &mut self, user must be mutable."
      ],
      [
        "    let email = EmailNotifier {",
        "Create an EmailNotifier instance using a struct literal."
      ],
      [
        "        recipient: user.email.clone(),",
        "Initialize recipient using a clone of the user's email. clone creates another owned String, so the original user.email remains available."
      ],
      [
        "    };",
        "Complete the EmailNotifier instance."
      ],
      [
        "    let sms = SMSNotifier {",
        "Create an SMSNotifier instance."
      ],
      [
        "        phone: String::from(\"9876543210\"),",
        "Initialize the phone field with an owned String."
      ],
      [
        "    };",
        "Complete the SMSNotifier instance."
      ],
      [
        "    send_notification(&email, \"Welcome to LOFT!\");",
        "Pass a reference to EmailNotifier. It implements Notifier, so it can be accepted by the function."
      ],
      [
        "    send_notification(&sms, \"Your verification code is 1234\");",
        "Pass a reference to SMSNotifier. It also implements Notifier, so the same function can use its send implementation."
      ],
      [
        "}",
        "Close the main function. The program demonstrates how structs organize data, methods provide behavior, and traits allow different types to share a common contract."
      ]
    ]
  },
  bridge: "Structs and traits are important in Rust because they provide a way to organize data and define reusable behavior without relying on traditional class-based inheritance. A struct groups related data, while methods associate behavior with a type through impl blocks. Traits describe the behavior required by a component without specifying how that behavior must be implemented. Unlike Go interfaces, Rust requires explicit trait implementations using impl TraitName for TypeName. A function can then accept a type implementing a trait instead of depending on one specific struct. This makes it possible to write reusable code that works with multiple implementations. These concepts become especially useful when building backend applications, where different database implementations, storage providers, notification services, and external APIs may need to work through common behavior.",
  predict: {
    question: "How many times does main call send_notification?",
    answer: "2"
  },
  expected: "Hello, my name is Vansh and I am 21 years old.\nEmail to new@example.com: Welcome to LOFT!\nSMS to 9876543210: Your verification code is 1234",
  fix: {
    rust: "trait Notifier {\n\tfn send(&self, message: &str);\n}\n\nstruct EmailNotifier {\n\trecipient: String,\n}\n\nimpl Notifier for EmailNotifier {\n\tfn send(&self) {\n\t\tprintln!(\"Email to {}\", self.recipient);\n\t}\n}\n\nfn send_notification(n: &impl Notifier, message: &str) {\n\tn.send(message);\n}\n\nfn main() {\n\tlet email = EmailNotifier {\n\t\trecipient: String::from(\"vansh@example.com\"),\n\t};\n\n\tsend_notification(&email, \"Welcome to LOFT!\");\n}"
  }
};
