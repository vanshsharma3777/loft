import type { Topic } from "../../content";

export const functions: Topic = {
  differences: {
    "python": "Python uses def and can supply default values for missing arguments.",
    "go": "Go functions can return several values together.",
    "rust": "Rust can return the last expression without a semicolon.",
    "java": "Java can give methods the same name if their parameter types differ."
  },
  guides: {
    java: {
      category: "Fundamentals",
      tags: "Functions,Parameters,Arguments,Return,Scope,Reusability",
      description: "A shop needs to add prices, multiply quantities and work out change. How can each calculation have a name you can use again?",
      overview: "A function is a named set of steps. Java calls a function inside a class a method. A call runs it. The values you give it are inputs, and return sends the answer back.",
      rule: "Match the inputs to the method you call. Use the returned value in a calculation or print it.",
      use: "Give a calculation a name when you need it more than once.",
      avoid: "Keep unrelated jobs separate. A method called add should not also print a receipt.",
      why: "One named calculation can serve many orders. Changing the inputs changes the answer without changing the steps.",
      how: "Start at main and follow the first add call. The two numbers become a and b. The sum goes back to the print line. Try the other calls one at a time.",
      mistakes: "Returning an answer does not show it on screen. Use the print command to see it. The order matters when subtracting.",
      uses: "A checkout can use one method to add prices and another to work out change.",
    },
  },
  guide: {
    category: "Fundamentals",
    tags: "Functions,Parameters,Arguments,Return,Scope,Reusability",
    description: "Learn how to organize code into reusable blocks called functions. Functions allow you to group instructions together, give them a name, and execute them whenever needed. They can accept inputs called parameters, perform operations, and return results. Understanding functions is essential for writing organized, reusable, and maintainable programs.",
    overview: "Imagine running a restaurant where you prepare the same dishes hundreds of times every day. Instead of writing down every cooking instruction whenever someone orders a dish, you create a recipe once and follow it whenever that dish is requested. Functions work similarly in programming. A function is a reusable block of code designed to perform a particular task. You define the function once and call it whenever you need that task to be performed. Functions can accept information through parameters, process that information, and return a result to the part of the program that called them. For example, a function named add can accept two numbers and return their sum. Functions also help divide large programs into smaller, manageable parts. Different programming languages provide different ways to declare and define functions, including regular named functions, anonymous functions, lambda expressions, methods, and closures. Although their syntax differs, they all help organize and reuse executable logic.",
    rule: "A function generally consists of a function name, optional parameters, a function body, and an optional return value. First, define the function using the syntax provided by your programming language. Parameters are variables listed in the function definition that receive values when the function is called. Arguments are the actual values passed during the call. The function body contains the instructions that execute when the function is invoked. The return statement sends a result back to the caller when the language and function form support returning a value. Some functions do not return a meaningful result and are used only to perform an action. Functions can also be defined in different forms, such as named functions, anonymous functions, arrow functions, lambda expressions, methods, and closures. Their exact behavior and declaration rules depend on the programming language.",
    use: "Use functions whenever a particular operation needs to be performed more than once or when a program can be divided into smaller logical tasks. They are useful for mathematical calculations, data validation, authentication, API requests, database operations, event handling, file processing, and business logic. Functions also make testing easier because individual operations can be tested independently. In larger applications, functions help separate responsibilities and prevent the same logic from being duplicated across multiple parts of the codebase.",
    avoid: "Do not create a separate function for every tiny instruction when doing so makes the program harder to understand. A function should generally represent a meaningful task or reusable operation. Avoid writing extremely large functions that perform several unrelated responsibilities because they become difficult to test, debug, and maintain. Also, avoid excessive parameters when a function requires too much information to perform a simple task. Consider whether the logic should be divided into smaller functions or whether a different program structure would make more sense.",
    why: "Consider building an application that needs to calculate the total price of products. Without functions, you might write the same multiplication and addition logic in multiple places whenever a total needs to be calculated. If the calculation changes, you would have to update every duplicated section. Instead, create a function called calculateTotal that accepts the product price and quantity, multiplies them, and returns the result. Whenever the application needs a total, it can call the same function with different arguments. This reduces duplicated code and ensures that the calculation behaves consistently throughout the application. The same principle applies to authentication, validation, database queries, and other operations used throughout software systems.",
    how: "Start by identifying a task that should be performed by a function. Give the function a meaningful name that describes what it does. Next, define the parameters it needs to receive as input. Write the required instructions inside the function body. If the function needs to provide a result, use the return mechanism supported by the language. Finally, call the function by using its name and passing the required arguments. For example, define an add function that accepts two numbers and returns their sum. When you call add(10, 20), the function receives 10 and 20, performs the addition, and returns 30. The calling code can then display or store that returned value.",
    mistakes: "A common beginner mistake is defining a function but forgetting to call it. Declaring a function does not automatically execute its body in most programming languages. Another mistake is confusing parameters with arguments. Parameters are variables defined in the function signature, whereas arguments are actual values supplied when the function is called. Beginners also sometimes forget to return a calculated result and expect a locally calculated value to become available outside the function. Another issue is using the wrong number or type of arguments. Understanding variable scope is equally important because a variable declared inside a function is generally not accessible outside it unless it is returned or otherwise exposed. Finally, remember that different languages support different function forms and follow different rules for return types, parameters, and function declarations.",
    uses: "Functions are used in almost every area of software development. Backend applications use functions to validate requests, authenticate users, process payments, and interact with databases. Frontend applications use functions to handle button clicks, update application state, and process user input. Operating systems and libraries expose functions for file operations, memory management, and networking. Functional programming uses concepts such as higher-order functions, closures, and lambda expressions to process data. Object-oriented programming organizes related behavior into methods associated with classes and objects. Understanding functions provides the foundation for learning these advanced programming concepts."
  },
  id: "functions",
  title: "Functions",
  realWorld: "Imagine a restaurant that prepares different dishes. Instead of explaining every cooking step whenever someone orders a dish, the restaurant maintains a recipe for each item. When a customer orders a particular dish, the kitchen follows the corresponding recipe and produces the result. A function works similarly: you define a task once and execute it whenever needed by calling its name and supplying the required information.",
  idea: "A function is a reusable block of code that performs a particular task. It can accept inputs through parameters, execute instructions, and return a result. You define a function and execute it by calling it. Different programming languages support different function forms, including named functions, anonymous functions, lambda expressions, arrow functions, methods, and closures. Functions help divide large programs into smaller responsibilities, reduce code duplication, and make applications easier to understand, test, and maintain.",
  bridge: "The fundamental purpose of functions is the same across Python, Go, Rust, Java, C++, and JavaScript: define reusable behavior and execute it when needed. However, their syntax and capabilities differ. Python uses def for regular functions and lambda for small anonymous functions. Go uses func and also supports methods, closures, and multiple return values. Rust uses fn for regular functions and closures for anonymous callable behavior. Java defines methods inside classes and supports overloaded methods and lambda expressions. C++ supports free functions, member functions, function templates, and lambda expressions. JavaScript supports function declarations, function expressions, arrow functions, generators, and asynchronous functions. Understanding these differences helps you recognize the same underlying concept across programming languages.",
  predict: {
    question: "What number does add(10, 20) return?",
    answer: "30"
  },
  expected: "30",
  code: {
    python: [
      [
        "def add(a, b):",
        "Define a function named add using the def keyword. The function accepts two parameters, a and b. Parameters are variables that receive values when the function is called. The colon indicates the beginning of the function body."
      ],
      [
        "    return a + b",
        "Calculate the sum of a and b and return the result to the caller. The return statement immediately ends the function and sends the calculated value back to the code that called it."
      ],
      [
        "result = add(10, 20)",
        "Call the add function with two arguments: 10 and 20. These values are assigned to parameters a and b respectively. The function calculates 30 and returns it, which is stored in the result variable."
      ],
      [
        "print(result)",
        "Display the value stored in result. Since the function returned 30, the output is 30."
      ],
      [
        "def greet():",
        "Define another function named greet. This function does not accept any parameters. Functions do not always need inputs; they can also perform actions independently."
      ],
      [
        "    print('Hello!')",
        "Display Hello! when the greet function is called. Unlike add, this function performs an action instead of explicitly returning a calculated result."
      ],
      [
        "greet()",
        "Call the greet function. Its body executes and displays Hello!."
      ],
      [
        "def multiply(a, b=2):",
        "Define a function with a default parameter. The parameter b has a default value of 2. If the caller does not provide a second argument, Python automatically uses this default value."
      ],
      [
        "    return a * b",
        "Multiply a and b and return the result."
      ],
      [
        "print(multiply(5))",
        "Call multiply with only one argument. Since no value is provided for b, its default value of 2 is used. The function returns 10."
      ],
      [
        "print(multiply(5, 3))",
        "Call multiply with two arguments. The provided value 3 replaces the default value of b, so the function returns 15."
      ],
      [
        "def total(*numbers):",
        "Define a function that accepts a variable number of positional arguments. The *numbers syntax collects all supplied positional arguments into a tuple named numbers."
      ],
      [
        "    return sum(numbers)",
        "Use Python's built-in sum() function to calculate the total of all values collected in numbers and return the result."
      ],
      [
        "print(total(10, 20, 30))",
        "Call total with three arguments. All three values are collected into the numbers tuple, and their sum, 60, is displayed."
      ],
      [
        "def show_user(**details):",
        "Define a function that accepts a variable number of keyword arguments. The **details syntax collects the supplied keyword arguments into a dictionary."
      ],
      [
        "    print(details)",
        "Display the dictionary containing the keyword arguments passed to the function."
      ],
      [
        "show_user(name='Vansh', age=21)",
        "Call show_user with two keyword arguments. Python collects them into a dictionary containing the name and age keys and passes that dictionary to details."
      ],
      [
        "square = lambda n: n * n",
        "Create a lambda function and assign it to the variable square. Lambda functions are small anonymous functions that contain a single expression. This function accepts n and returns n multiplied by itself."
      ],
      [
        "print(square(5))",
        "Call the lambda function through the square variable with the argument 5. It calculates 5 multiplied by 5 and displays 25."
      ],
      [
        "def outer():",
        "Define a function named outer. This function will contain another function inside its body. Such a function is called a nested function."
      ],
      [
        "    def inner():",
        "Define a nested function named inner inside outer. It can access variables from its enclosing function when needed."
      ],
      [
        "        print('Inside inner')",
        "Display a message when the inner function executes."
      ],
      [
        "    inner()",
        "Call the inner function from inside outer. This demonstrates how a function can call another function defined within its scope."
      ],
      [
        "outer()",
        "Call the outer function. It executes its body, calls inner, and displays Inside inner."
      ],
      [
        "def countdown(n):",
        "Define a generator function named countdown. Generator functions use yield to produce values one at a time instead of returning all values immediately."
      ],
      [
        "    while n > 0:",
        "Continue the loop while n is greater than zero."
      ],
      [
        "        yield n",
        "Produce the current value of n and temporarily pause the generator. Its execution can continue from this point when the next value is requested."
      ],
      [
        "        n -= 1",
        "Decrease n by one before the next iteration."
      ],
      [
        "for number in countdown(3):",
        "Call the generator function and iterate over its produced values. The generator yields 3, then 2, and finally 1."
      ],
      [
        "    print(number)",
        "Display each value produced by the generator."
      ]
    ],
    go: [
      [
        "package main",
        "Every executable Go program belongs to a package. The package name main identifies this as an executable program."
      ],
      [
        "import \"fmt\"",
        "Import the fmt package, which provides formatted input and output functions. We need it to display the results using fmt.Println()."
      ],
      [
        "func add(a int, b int) int {",
        "Declare a named function called add using the func keyword. It accepts two integer parameters, a and b, and returns an integer. The final int in the signature specifies the return type."
      ],
      [
        "\treturn a + b",
        "Calculate the sum of a and b and return it to the caller. Go requires the returned value to match the function's declared return type."
      ],
      [
        "}",
        "Close the add function."
      ],
      [
        "func divide(a, b float64) (float64, float64) {",
        "Define a function named divide that accepts two float64 parameters and returns two float64 values. Go supports multiple return values, which are useful when a function needs to provide more than one result."
      ],
      [
        "\treturn a / b, a",
        "Return two values: the result of dividing a by b and the original value of a. Both returned values must match the declared return types."
      ],
      [
        "}",
        "Close the divide function."
      ],
      [
        "func sum(numbers ...int) int {",
        "Define a variadic function. The ...int syntax allows the function to accept any number of integer arguments. Inside the function, numbers behaves like a slice of integers."
      ],
      [
        "\ttotal := 0",
        "Create a variable named total and initialize it to zero. Go automatically determines its type as int."
      ],
      [
        "\tfor _, number := range numbers {",
        "Iterate over all integers supplied to the function. The underscore ignores the index, while number receives each element's value."
      ],
      [
        "\t\ttotal += number",
        "Add the current number to the running total."
      ],
      [
        "\t}",
        "Close the for loop."
      ],
      [
        "\treturn total",
        "Return the final sum after all elements have been processed."
      ],
      [
        "}",
        "Close the sum function."
      ],
      [
        "type Calculator struct{}",
        "Define a struct named Calculator. Go uses structs to group data, and methods can be associated with struct types."
      ],
      [
        "func (c Calculator) Multiply(a, b int) int {",
        "Define a method named Multiply with a Calculator receiver. The receiver c associates this function with the Calculator type. Unlike a regular function, this method can be called using a Calculator value."
      ],
      [
        "\treturn a * b",
        "Multiply the two integer parameters and return the result."
      ],
      [
        "}",
        "Close the Multiply method."
      ],
      [
        "func main() {",
        "Define the main function, which is the entry point of the Go program."
      ],
      [
        "\tresult := add(10, 20)",
        "Call the add function with two arguments and store its returned value in result."
      ],
      [
        "\tfmt.Println(\"Sum:\", result)",
        "Display the calculated sum using fmt.Println()."
      ],
      [
        "\tfirst, second := divide(10, 2)",
        "Call divide and receive both returned values. Go allows multiple values to be assigned to multiple variables in a single statement."
      ],
      [
        "\tfmt.Println(\"Division:\", first, \"Original:\", second)",
        "Display both values returned by divide."
      ],
      [
        "\tfmt.Println(\"Total:\", sum(10, 20, 30))",
        "Call the variadic sum function with three arguments. It returns 60, which is displayed."
      ],
      [
        "\tcalculator := Calculator{}",
        "Create a Calculator value using a struct literal. We will use this value to call the Multiply method."
      ],
      [
        "\tfmt.Println(\"Product:\", calculator.Multiply(4, 5))",
        "Call the Multiply method using the calculator value. The method returns 20, which is displayed."
      ],
      [
        "}",
        "Close the main function."
      ]
    ],
    rust: [
      [
        "fn add(a: i32, b: i32) -> i32 {",
        "Define a named function called add using the fn keyword. It accepts two i32 parameters and returns an i32 value. The arrow followed by i32 specifies the return type."
      ],
      [
        "    a + b",
        "Calculate the sum of a and b. Rust allows the final expression of a function to be returned automatically when it does not end with a semicolon."
      ],
      [
        "}",
        "Close the add function."
      ],
      [
        "fn multiply(a: i32, b: i32) -> i32 {",
        "Define another named function called multiply. It accepts two integers and returns an integer."
      ],
      [
        "    return a * b;",
        "Multiply a and b and explicitly return the result using the return keyword. Rust supports both explicit returns and returning the final expression."
      ],
      [
        "}",
        "Close the multiply function."
      ],
      [
        "fn sum(numbers: &[i32]) -> i32 {",
        "Define a function that accepts a reference to a slice of integers. Unlike variadic functions in some other languages, Rust commonly uses slices when a function needs to accept a variable-sized collection of values."
      ],
      [
        "    numbers.iter().sum()",
        "Create an iterator over the slice and calculate the sum of its elements. The final expression returns the calculated value."
      ],
      [
        "}",
        "Close the sum function."
      ],
      [
        "struct Calculator;",
        "Define a unit struct named Calculator. It provides a type on which associated functions and methods can be implemented."
      ],
      [
        "impl Calculator {",
        "Start an implementation block for Calculator. Rust uses impl blocks to define associated functions and methods belonging to a type."
      ],
      [
        "    fn square(n: i32) -> i32 {",
        "Define an associated function named square. It belongs to Calculator but does not receive self, so it is not an instance method."
      ],
      [
        "        n * n",
        "Multiply n by itself and return the result through the final expression."
      ],
      [
        "    }",
        "Close the square function."
      ],
      [
        "    fn double(&self, n: i32) -> i32 {",
        "Define a method named double. The &self parameter borrows the current instance, allowing the method to access the instance through a shared reference."
      ],
      [
        "        n * 2",
        "Multiply the supplied integer by two and return the result."
      ],
      [
        "    }",
        "Close the double method."
      ],
      [
        "}",
        "Close the implementation block."
      ],
      [
        "fn main() {",
        "Define the main function, which is the entry point of the Rust program."
      ],
      [
        "    println!(\"Sum: {}\", add(10, 20));",
        "Call add with two arguments and display the returned sum using the println! macro."
      ],
      [
        "    println!(\"Product: {}\", multiply(4, 5));",
        "Call multiply with two arguments and display the returned product."
      ],
      [
        "    let numbers = [10, 20, 30];",
        "Create an array containing three integers."
      ],
      [
        "    println!(\"Total: {}\", sum(&numbers));",
        "Pass a reference to the array to the sum function. The function calculates the total and returns 60."
      ],
      [
        "    println!(\"Square: {}\", Calculator::square(5));",
        "Call the associated function square using the type name Calculator and the :: syntax. No Calculator instance is required."
      ],
      [
        "    let calculator = Calculator;",
        "Create a Calculator instance. This instance will be used to call the double method."
      ],
      [
        "    println!(\"Double: {}\", calculator.double(5));",
        "Call the double method on the calculator instance. Rust automatically provides the receiver reference for &self."
      ],
      [
        "    let square = |n: i32| n * n;",
        "Define a closure and assign it to square. Closures are anonymous callable constructs that can capture variables from their surrounding environment. This closure accepts an integer and returns its square."
      ],
      [
        "    println!(\"Closure: {}\", square(6));",
        "Call the closure with 6 and display the returned result, which is 36."
      ],
      [
        "}",
        "Close the main function."
      ]
    ],
    java: [
      [
        "public class Main {",
        "A class groups code under one name. Main holds the steps that start this program."
      ],
      [
        "    static int add(int a, int b) {",
        "Define a method, a named set of steps, called add. It accepts two whole numbers called a and b. Static lets us use it without making an object."
      ],
      [
        "        return a + b;",
        "Add the two inputs. Return sends the result to the line that asked for it."
      ],
      [
        "    }",
        "This closes the first add method. It handles whole numbers."
      ],
      [
        "    static double add(double a, double b) {",
        "Double means a number that can include a decimal point. This version of add takes two such numbers."
      ],
      [
        "        return a + b;",
        "Add the decimal values. Return sends their sum back."
      ],
      [
        "    }",
        "This closes the second add method. Java chooses between the two versions by looking at the inputs."
      ],
      [
        "    static int multiply(int a, int b) {",
        "Define a method called multiply. It takes two whole numbers and gives back a whole number."
      ],
      [
        "        return a * b;",
        "The star means multiply. Send the product back to the caller, the code that asked for it."
      ],
      [
        "    }",
        "This ends multiply. Calling it again can use a different pair of numbers."
      ],
      [
        "    static int sum(int... numbers) {",
        "Three dots after int mean the method can take several whole numbers. Inside sum, Java groups them into an array called numbers."
      ],
      [
        "        int total = 0;",
        "Start a running total at zero. Each call to sum gets a fresh total."
      ],
      [
        "        for (int number : numbers) {",
        "The colon means take one number at a time from numbers. Call that value number for this turn."
      ],
      [
        "            total += number;",
        "Add number to the total. Keep the new sum for the next turn."
      ],
      [
        "        }",
        "This closes the loop. After the last number, Java goes on to return."
      ],
      [
        "        return total;",
        "Send the finished total back. If there were no numbers, the total is still zero."
      ],
      [
        "    }",
        "This closes sum. Its temporary names are no longer needed."
      ],
      [
        "    int subtract(int a, int b) {",
        "This method subtracts two whole numbers. It has no static word, so it needs an object, a copy made from the class."
      ],
      [
        "        return a - b;",
        "Take b away from a. Return gives the difference back."
      ],
      [
        "    }",
        "This closes subtract. It can run on an object made from Main."
      ],
      [
        "    public static void main(String[] args) {",
        "Java starts in main, a named set of steps. Public and static let Java run it directly, and void means it sends no value back. String[] args holds any words supplied at startup."
      ],
      [
        "        System.out.println(\"Sum: \" + add(10, 20));",
        "Call add with 10 and 20. Join the returned number to the text Sum and print the line."
      ],
      [
        "        System.out.println(\"Decimal Sum: \" + add(2.5, 3.5));",
        "The decimal points select the other version of add. Print the result with its label."
      ],
      [
        "        System.out.println(\"Product: \" + multiply(4, 5));",
        "Pass four and five to multiply. Print the product it sends back."
      ],
      [
        "        System.out.println(\"Total: \" + sum(10, 20, 30));",
        "Pass three numbers to sum. The loop adds all three before the result is printed."
      ],
      [
        "        Main obj = new Main();",
        "The word new makes an object from Main. Keep it under the name obj for the next line."
      ],
      [
        "        System.out.println(\"Difference: \" + obj.subtract(20, 5));",
        "The dot asks obj to run subtract. Print the result of taking five away from twenty."
      ],
      [
        "    }",
        "This closes main. All the starting steps have run."
      ],
      [
        "}",
        "This closes the Main class. The program needs no more steps."
      ]
    ]
  },
  fix: {
    python: "def add(a, b):\n    return a + b\n\nresult = add(10, 20)\nprint(result)\n\ndef multiply(a, b=2):\n    return a * b\n\nprint(multiply(5))\n\nsquare = lambda n: n * n\nprint(square(5))",
    go: "package main\nimport \"fmt\"\n\nfunc add(a int, b int) int {\n\treturn a + b\n}\n\nfunc divide(a, b float64) (float64, float64) {\n\treturn a / b, a\n}\n\nfunc sum(numbers ...int) int {\n\ttotal := 0\n\tfor _, number := range numbers {\n\t\ttotal += number\n\t}\n\treturn total\n}\n\ntype Calculator struct{}\n\nfunc (c Calculator) Multiply(a, b int) int {\n\treturn a * b\n}\n\nfunc main() {\n\tfmt.Println(add(10, 20))\n\tfirst, second := divide(10, 2)\n\tfmt.Println(first, second)\n\tfmt.Println(sum(10, 20, 30))\n\tcalculator := Calculator{}\n\tfmt.Println(calculator.Multiply(4, 5))\n}",
    rust: "fn add(a: i32, b: i32) -> i32 {\n    a + b\n}\n\nfn multiply(a: i32, b: i32) -> i32 {\n    return a * b;\n}\n\nfn sum(numbers: &[i32]) -> i32 {\n    numbers.iter().sum()\n}\n\nstruct Calculator;\n\nimpl Calculator {\n    fn square(n: i32) -> i32 {\n        n * n\n    }\n\n    fn double(&self, n: i32) -> i32 {\n        n * 2\n    }\n}\n\nfn main() {\n    println!(\"{}\", add(10, 20));\n    println!(\"{}\", multiply(4, 5));\n    let numbers = [10, 20, 30];\n    println!(\"{}\", sum(&numbers));\n    println!(\"{}\", Calculator::square(5));\n    let calculator = Calculator;\n    println!(\"{}\", calculator.double(5));\n    let square = |n: i32| n * n;\n    println!(\"{}\", square(6));\n}",
    java: "public class Main {\n    static int add(int a, int b) {\n        return a + b;\n    }\n\n    static double add(double a, double b) {\n        return a + b;\n    }\n\n    static int multiply(int a, int b) {\n        return a * b;\n    }\n\n    static int sum(int... numbers) {\n        int total = 0;\n        for (int number : numbers) {\n            total += number;\n        }\n        return total;\n    }\n\n    int subtract(int a, int b) {\n        return a - b;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(add(10, 20));\n        System.out.println(add(2.5, 3.5));\n        System.out.println(multiply(4, 5));\n        System.out.println(sum(10, 20, 30));\n        Main obj = new Main();\n        System.out.println(obj.subtract(20, 5));\n    }\n}"
  }
};
