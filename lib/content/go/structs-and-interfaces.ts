import type { Topic } from "../../content";

export const structsInterfaces: Topic = {
  guide: {
    category: "Program structure",
    tags: "Structs,Fields,Methods,Receivers,Interfaces,Composition",
    description: "Learn how Go uses structs to group related data into custom types and interfaces to define behavior that different types can implement. Structs help organize data, while interfaces allow different types to be used through a common set of methods. Together, they provide a flexible way to design programs without relying on traditional class-based inheritance.",
    overview: "Imagine building a user management system. Every user has information such as a name, email address, and age. Instead of creating separate variables for every user property, you can group related information into a single structure. Go provides structs for this purpose. A struct is a custom data type that groups multiple fields under one name. However, applications do more than store information. Different types of objects may also need to perform similar operations. For example, an email notification service and an SMS notification service both need to send messages, even though their internal implementations are different. Go uses interfaces to describe this shared behavior. An interface defines a set of method signatures that a type must provide to satisfy that interface. Unlike traditional object-oriented languages, Go does not require a type to explicitly declare that it implements an interface. If a type provides all the required methods, it automatically satisfies the interface. Structs organize data, methods define behavior associated with types, and interfaces allow different types to be used through a common contract.",
    rule: "Start by defining a struct using the type and struct keywords. Inside its body, declare the fields that represent the data belonging to that type. You can create instances using a struct literal and access their fields using the dot operator. To associate behavior with a type, define methods using a receiver in the function declaration. A receiver connects a method to a particular type. Use a value receiver when the method does not need to modify the original value, and a pointer receiver when it needs to modify the original value or avoid copying a larger struct. To define an interface, use the interface keyword and list the required method signatures. Any type that implements all those methods automatically satisfies the interface. You do not need to write an explicit implements declaration. A function can accept an interface as a parameter and work with any value that satisfies its requirements.",
    use: "Use structs when you need to represent entities containing related data, such as users, products, orders, payments, and configuration settings. Use methods when behavior naturally belongs to a particular type. Interfaces are useful when multiple types need to provide the same behavior through different implementations. For example, an application might support email, SMS, and push notifications through a common notification interface. Interfaces also help separate application logic from implementation details, making code easier to test, extend, and maintain. They are particularly useful when building APIs, database layers, storage systems, payment integrations, and other applications that need interchangeable implementations.",
    avoid: "Do not create a separate interface for every struct without a meaningful reason. An interface should represent behavior that the application actually needs to abstract or share. Avoid adding unnecessary methods to interfaces because every implementing type must provide all of them. Also, do not assume that Go structs behave exactly like classes in Java or C++. Go does not provide traditional class-based inheritance. Instead, it encourages composition, where one struct can contain or embed another struct. Be careful when choosing between value and pointer receivers because they affect how methods operate on values and which method sets satisfy interfaces. Finally, avoid using empty interfaces everywhere when a more specific interface or concrete type would communicate your requirements more clearly.",
    why: "Consider building a notification system for an application. Initially, the application only supports email notifications. You create an EmailNotifier struct containing the recipient's email address and define a method that sends a message. Later, the application needs to support SMS notifications as well. Without an interface, you might end up writing separate functions for every notification type. Instead, define a Notifier interface containing a Send method. Both EmailNotifier and SMSNotifier can provide their own implementation of that method. Now, a single function can accept the Notifier interface and send notifications without knowing whether the underlying implementation uses email or SMS. This makes the application easier to extend because adding another notification type does not require rewriting the existing notification-handling logic.",
    how: "Start by defining a struct named EmailNotifier with a field that stores the recipient's email address. Create an instance of this struct using a struct literal and assign a value to its field. Next, define a Send method using a pointer receiver so that the method is associated with EmailNotifier. Create an interface named Notifier and declare the Send method signature inside it. Now define another struct named SMSNotifier and give it its own Send method. Both types automatically satisfy the Notifier interface because they provide the required method. Finally, create a function that accepts a Notifier parameter. Pass either an EmailNotifier or an SMSNotifier to this function. The function can call Send without knowing which concrete type it received. This demonstrates how structs represent data, methods provide behavior, and interfaces allow different implementations to work through a shared contract.",
    mistakes: "A common beginner mistake is confusing a struct with a class. Go structs group data, but they do not provide traditional class-based inheritance. Another mistake is assuming that a type must explicitly declare that it implements an interface. Go uses implicit interface satisfaction, so a type automatically implements an interface when it provides all the required methods. Beginners also sometimes use value receivers when they intend to modify the original struct. A value receiver operates on a copy, while a pointer receiver can modify the original value. Another issue is defining a method with a different parameter or return type from the interface signature. Even a small difference means the type does not satisfy that interface. Finally, remember that embedding a struct is a form of composition, not traditional inheritance.",
    uses: "Structs and interfaces are used throughout Go applications. Web servers use structs to represent requests, responses, users, and configuration. Database applications use structs to represent records and interfaces to abstract database operations. Payment systems use interfaces to support multiple payment providers through a common contract. Storage applications can define interfaces for local storage, cloud storage, and other implementations. Testing frameworks use interfaces to replace real dependencies with mock implementations. Go's standard library also uses interfaces extensively, particularly for input/output operations, HTTP handling, and error handling. Understanding structs and interfaces is essential for designing modular Go applications and building maintainable backend systems."
  },
  id: "structs-and-interfaces",
  title: "Structs and Interfaces",
  realWorld: "Imagine a notification system that supports email and SMS. Both notification services have different information and different ways of sending messages, but they share one responsibility: delivering a notification. Structs represent the information required by each service, while an interface defines the common Send behavior. A single function can then work with either service without needing to know its internal implementation.",
  code: {
    go: [
      [
        "package main",
        "Every executable Go program belongs to a package. The package name main tells Go that this package contains an executable program."
      ],
      [
        "import \"fmt\"",
        "Import the fmt package, which provides formatted input and output functions. We will use fmt.Println() to display notification messages and other information."
      ],
      [
        "type User struct {",
        "Declare a custom type named User using the type keyword and the struct keyword. A struct groups related fields into a single data structure. In this example, User represents a person in our application."
      ],
      [
        "\tName  string",
        "Declare a field named Name with the string type. This field stores the user's name. Fields inside a struct can have different data types depending on the information they represent."
      ],
      [
        "\tEmail string",
        "Declare another string field named Email. It stores the user's email address. Both Name and Email are exported fields because their names begin with uppercase letters, meaning they can be accessed from other packages."
      ],
      [
        "\tAge   int",
        "Declare an integer field named Age. It stores the user's age. A struct can contain multiple fields, and each field has its own name and data type."
      ],
      [
        "}",
        "Close the User struct definition. The custom data type is now available for creating User values."
      ],
      [
        "func (u User) Introduce() {",
        "Define a method named Introduce with a value receiver. The expression (u User) is called the receiver and associates this method with the User type. The receiver variable u represents the User value on which the method is called. Unlike a regular function, a method belongs to a particular type."
      ],
      [
        "\tfmt.Println(\"Hello, my name is\", u.Name)",
        "Access the Name field through the receiver using the dot operator. Display a greeting containing the user's name. Because this is a value receiver, the method operates on a copy of the User value."
      ],
      [
        "}",
        "Close the Introduce method."
      ],
      [
        "func (u *User) UpdateEmail(email string) {",
        "Define another method named UpdateEmail using a pointer receiver. The *User receiver means the method receives a pointer to the original User value rather than a copy. The email parameter accepts the new email address."
      ],
      [
        "\tu.Email = email",
        "Update the Email field through the pointer receiver. Because u points to the original User value, this modification changes the actual struct rather than a separate copy."
      ],
      [
        "}",
        "Close the UpdateEmail method."
      ],
      [
        "type Notifier interface {",
        "Declare an interface named Notifier. An interface defines a set of method signatures that a type must provide to satisfy it. Unlike a struct, an interface describes behavior rather than storing ordinary application data."
      ],
      [
        "\tSend(message string)",
        "Declare a method signature named Send that accepts a string parameter and does not return a value. Any type that provides a matching Send method can satisfy the Notifier interface."
      ],
      [
        "}",
        "Close the Notifier interface definition. The interface now describes the behavior required by a notification service."
      ],
      [
        "type EmailNotifier struct {",
        "Declare a struct named EmailNotifier. It represents an email notification service and stores the information required to send an email."
      ],
      [
        "\tRecipient string",
        "Declare a string field named Recipient. It stores the email address where the notification should be delivered."
      ],
      [
        "}",
        "Close the EmailNotifier struct definition."
      ],
      [
        "func (e EmailNotifier) Send(message string) {",
        "Define a method named Send with a value receiver of type EmailNotifier. Its signature matches the Send method declared in the Notifier interface. Because the method signatures match, EmailNotifier automatically satisfies Notifier. No explicit implements keyword is required in Go."
      ],
      [
        "\tfmt.Println(\"Email to\", e.Recipient+\":\", message)",
        "Access the Recipient field through the receiver and display the email notification. This represents the email-specific implementation of the shared Send behavior."
      ],
      [
        "}",
        "Close the Send method. EmailNotifier now provides the behavior required by Notifier."
      ],
      [
        "type SMSNotifier struct {",
        "Declare another struct named SMSNotifier. It represents a different notification service that sends messages through SMS."
      ],
      [
        "\tPhone string",
        "Declare a string field named Phone. It stores the phone number associated with the SMS recipient."
      ],
      [
        "}",
        "Close the SMSNotifier struct definition."
      ],
      [
        "func (s SMSNotifier) Send(message string) {",
        "Define a Send method for SMSNotifier. Its signature also matches the Notifier interface. This means SMSNotifier automatically satisfies the same interface even though its internal implementation is different from EmailNotifier."
      ],
      [
        "\tfmt.Println(\"SMS to\", s.Phone+\":\", message)",
        "Access the Phone field through the receiver and display the SMS notification. This represents the SMS-specific implementation of Send."
      ],
      [
        "}",
        "Close the Send method. Both EmailNotifier and SMSNotifier now provide the same interface behavior through different implementations."
      ],
      [
        "func sendNotification(n Notifier, message string) {",
        "Define a function named sendNotification that accepts a Notifier interface and a string message. The function does not require a specific struct type. Any value satisfying Notifier can be passed as the first argument."
      ],
      [
        "\tn.Send(message)",
        "Call the Send method through the interface. Go automatically dispatches the method to the concrete value stored inside n. If n contains an EmailNotifier, its Send method executes. If it contains an SMSNotifier, the SMS implementation executes."
      ],
      [
        "}",
        "Close the sendNotification function. It can now work with multiple notification implementations without knowing their concrete types."
      ],
      [
        "func main() {",
        "Define the main function, which is the entry point of the Go program. We will create structs, call methods, and use the interface inside this function."
      ],
      [
        "\tuser := User{Name: \"Vansh\", Email: \"vansh@example.com\", Age: 21}",
        "Create a User value using a struct literal. The field names are explicitly provided along with their values. This initializes the struct with the supplied information."
      ],
      [
        "\tuser.Introduce()",
        "Call the Introduce method using the user value. Go automatically supplies the receiver, so you do not need to pass user as a separate argument."
      ],
      [
        "\tuser.UpdateEmail(\"new@example.com\")",
        "Call the UpdateEmail method and provide a new email address. The method has a pointer receiver. Go automatically takes the address of an addressable user variable when the method call permits it, allowing the method to modify the original struct."
      ],
      [
        "\tfmt.Println(\"Updated email:\", user.Email)",
        "Access the updated Email field and display it. This confirms that the pointer receiver modified the original User value."
      ],
      [
        "\temail := EmailNotifier{Recipient: \"vansh@example.com\"}",
        "Create an EmailNotifier value using a struct literal. The Recipient field is initialized with an email address. This value provides the Send method required by Notifier."
      ],
      [
        "\tsms := SMSNotifier{Phone: \"9876543210\"}",
        "Create an SMSNotifier value and initialize its Phone field. This type also provides the Send method required by Notifier."
      ],
      [
        "\tsendNotification(email, \"Welcome to LOFT!\")",
        "Pass the EmailNotifier value to sendNotification. Since EmailNotifier satisfies Notifier, Go allows it to be used wherever a Notifier is expected. The email-specific Send method executes."
      ],
      [
        "\tsendNotification(sms, \"Your verification code is 1234\")",
        "Pass the SMSNotifier value to the same function. SMSNotifier also satisfies Notifier, so the function executes its SMS-specific Send method without requiring any changes to sendNotification."
      ],
      [
        "}",
        "Close the main function. The program demonstrates how structs organize data, methods provide behavior, and interfaces allow different types to be used through a common contract."
      ]
    ]
  },
  bridge: "Structs and interfaces are particularly important in Go because the language uses composition and implicit interface implementation instead of traditional class-based inheritance. A struct groups related data, while methods associate behavior with a type through receivers. Interfaces describe the behavior required by a component without specifying how that behavior must be implemented. A type automatically satisfies an interface when it provides all the required methods with matching signatures. This makes it possible to write functions that depend on behavior rather than specific concrete types. These concepts become especially useful when building backend applications, where different database implementations, storage providers, notification services, and external APIs may need to work through common interfaces.",
  predict: {
    question: "How many times does main call sendNotification?",
    answer: "2"
  },
  expected: "Email to vansh@example.com: Welcome to LOFT!\nSMS to 9876543210: Your verification code is 1234",
  fix: {
    go: "package main\n\nimport \"fmt\"\n\ntype Notifier interface {\n\tSend(message string)\n}\n\ntype EmailNotifier struct {\n\tRecipient string\n}\n\nfunc (e EmailNotifier) Send() {\n\tfmt.Println(\"Email to\", e.Recipient)\n}\n\nfunc sendNotification(n Notifier, message string) {\n\tn.Send(message)\n}\n\nfunc main() {\n\temail := EmailNotifier{Recipient: \"vansh@example.com\"}\n\tsendNotification(email, \"Welcome to LOFT!\")\n}"
  }
};
