import type { Topic } from "../../content";

export const listsDictionaries: Topic = {
  differences: {
    "python": "A list keeps items in order. A dictionary finds a value by key.",
    "java": "ArrayList stores items in order and HashMap pairs keys with values.",
    "rust": "Vec stores ordered items and HashMap.get returns an optional value.",
    "go": "A slice stores ordered values. A map looks up a value by key."
  },
  guide: {
    category: "Data structures",
    tags: "Lists,Arrays,Dictionaries,Maps,Collections,KeyValue",
    description: "Learn how different programming languages store and manage collections of data using lists and dictionaries. Lists organize multiple values in an ordered sequence, while dictionaries store information as key-value pairs. Explore Python lists and dictionaries, Java ArrayLists and HashMaps, C++ vectors and unordered maps, Rust vectors and HashMaps, Go slices and maps, and JavaScript arrays and Maps.",
    overview: "Imagine building an application that manages students and their marks. You need to store multiple student names, retrieve them by their positions, add new students, and remove existing ones. You also need to associate each student with their marks. Storing every value in a separate variable would quickly become difficult to manage. Programming languages provide collection data structures to solve this problem. A list is an ordered collection that stores multiple values and allows them to be accessed using their positions or indexes. A dictionary is a collection that stores data as key-value pairs, allowing values to be retrieved using their associated keys. Different programming languages provide different implementations of these concepts. Python provides built-in lists and dictionaries. Java provides collection types such as ArrayList and HashMap. C++ provides containers such as vector and unordered_map. Rust provides Vec and HashMap. Go uses slices and maps, while JavaScript provides arrays and Map objects. Although their syntax and internal implementations differ, these structures solve similar problems: organizing, accessing, modifying, and managing collections of data.",
    rule: "Start by identifying whether your data needs to be stored as an ordered sequence or as key-value pairs. Use a list-like collection when values need to be maintained in sequence and accessed using indexes. Use a dictionary-like collection when each value needs to be associated with a unique key. Add elements using the language's collection methods or syntax, access them using indexes or keys, and remove them using the appropriate operation. Use loops to iterate over collections and process their elements. Remember that different languages have different collection implementations. Python uses list and dict, Java commonly uses ArrayList and HashMap, C++ uses vector and unordered_map, Rust uses Vec and HashMap, Go uses slices and maps, and JavaScript uses Array and Map.",
    use: "Use lists when you need to store multiple related values in an ordered collection, such as student names, product prices, messages, tasks, or transaction histories. Lists are useful when you need indexed access, iteration, insertion, deletion, or sorting. Use dictionaries when you need to associate one value with another, such as mapping usernames to email addresses, product IDs to prices, or student names to marks. Dictionaries are particularly useful for lookups because they generally provide efficient average-case access by key. These structures are used extensively in application development, API processing, database operations, caching, data transformation, and algorithm implementation.",
    avoid: "Avoid using a list when your primary requirement is retrieving values through unique keys. A dictionary or map is usually more appropriate for that purpose. Similarly, avoid using a dictionary when the order and position of elements are the primary requirements. Do not assume that every language implements lists and dictionaries in the same way. For example, Python lists can contain different data types, while Java generic collections and Rust vectors normally store values of a specified type. Also, remember that maps generally require unique keys, so inserting a value using an existing key may replace the previous value. Choose between ordered and unordered map implementations based on whether sorted ordering or lookup performance matters.",
    why: "Consider building a student management system. You need to maintain a list of all student names and also store each student's marks. A list can store the names in an ordered sequence, allowing you to access the first student, the second student, or the last student using an index. However, finding a particular student's marks by searching through a list of separate values can become inefficient and difficult to maintain. A dictionary solves this problem by associating each student's name with their marks. You can retrieve the marks directly using the student's name as a key. As the application grows, these collections make it easier to add new records, update existing values, remove information, and process large amounts of data. Understanding lists and dictionaries is essential because almost every real-world application needs to organize and retrieve collections of information.",
    how: "Start by creating a list-like collection containing multiple student names. Access individual elements using their indexes and add new elements using the language's append, add, push, or equivalent operation. Remove an element using the appropriate removal method and iterate over the collection using a loop. Next, create a dictionary-like collection that associates student names with their marks. Insert key-value pairs, retrieve values using their keys, update existing entries, and delete entries when necessary. Finally, iterate over the dictionary to access both keys and values. Repeat the same operations using the collection types provided by each language. This demonstrates that although the syntax differs, lists and dictionaries solve similar data organization problems.",
    mistakes: "A common beginner mistake is confusing a list index with a dictionary key. Lists use positions to access elements, while dictionaries use keys to retrieve associated values. Another mistake is assuming that every language uses the same collection names. Java uses ArrayList rather than Python's built-in list, Rust uses Vec, and Go uses slices. Beginners also sometimes access an index that does not exist, which can cause runtime errors or panics. Another issue is assuming that dictionary keys can always be duplicated. Maps generally maintain unique keys, and assigning an existing key usually replaces its previous value. Finally, remember that some map implementations preserve insertion order, some sort keys, and others do not guarantee iteration order.",
    uses: "Lists and dictionaries are used throughout software development. Web applications use lists to display products, users, messages, and notifications. Dictionaries and maps are used to represent JSON objects, configuration settings, user information, and API responses. Database applications use collections to process query results and associate records with identifiers. Caching systems use key-value maps to retrieve stored information efficiently. Algorithms use lists for sorting, searching, and traversal, while maps are useful for frequency counting, grouping, and fast lookups. Understanding these structures is essential for working with APIs, databases, backend systems, frontend applications, and data processing."
  },
  id: "lists-and-dictionaries",
  title: "Lists and Dictionaries",
  realWorld: "Imagine building a student management system. The application needs to store multiple student names, display them in order, and add or remove students when required. It also needs to associate every student with their marks. A list-like collection stores the names in sequence, while a dictionary-like collection maps each student's name to their marks. You can access students using indexes, retrieve marks using names as keys, update existing records, and iterate over the entire collection. Every language provides structures for these operations, although their names and syntax differ.",
  code: {
    python: [
      [
        "# Create a list",
        "A list stores multiple values in an ordered and mutable collection. Python lists can contain values of different data types."
      ],
      [
        "students = [\"Vansh\", \"Aman\", \"Rahul\"]",
        "Create a list named students containing three student names. Square brackets define a list, and elements are separated by commas."
      ],
      [
        "print(students)",
        "Display the complete list."
      ],
      [
        "# Access list elements",
        "List elements can be accessed using their zero-based indexes."
      ],
      [
        "print(students[0])",
        "Access the element at index 0, which is Vansh. Python indexing starts from zero."
      ],
      [
        "print(students[-1])",
        "Use a negative index to access an element from the end. Index -1 refers to the last element."
      ],
      [
        "# Add elements",
        "Python provides append() to add an element at the end and insert() to add an element at a specific position."
      ],
      [
        "students.append(\"Priya\")",
        "Add Priya to the end of the students list."
      ],
      [
        "students.insert(1, \"Neha\")",
        "Insert Neha at index 1. Existing elements from that position onward shift to the right."
      ],
      [
        "# Update and remove elements",
        "List elements can be modified or removed using their indexes or values."
      ],
      [
        "students[0] = \"Vansh Sharma\"",
        "Replace the element at index 0 with Vansh Sharma."
      ],
      [
        "students.remove(\"Aman\")",
        "Remove the first occurrence of Aman from the list."
      ],
      [
        "students.pop()",
        "Remove and return the last element of the list."
      ],
      [
        "# Iterate over a list",
        "A for loop can process each element in the list."
      ],
      [
        "for student in students:",
        "Iterate through every student. During each iteration, student refers to the current element."
      ],
      [
        "    print(student)",
        "Display the current student's name."
      ],
      [
        "# Create a dictionary",
        "A dictionary stores information as key-value pairs. Each key must be unique."
      ],
      [
        "marks = {\"Vansh\": 90, \"Aman\": 85, \"Rahul\": 88}",
        "Create a dictionary named marks. Student names are keys, and their marks are the associated values."
      ],
      [
        "print(marks)",
        "Display the complete dictionary."
      ],
      [
        "# Access dictionary values",
        "Dictionary values are retrieved using their corresponding keys."
      ],
      [
        "print(marks[\"Vansh\"])",
        "Retrieve the value associated with the Vansh key. This returns 90."
      ],
      [
        "print(marks.get(\"Priya\", 0))",
        "Use get() to retrieve a value safely. If Priya does not exist, return the default value 0 instead of raising a KeyError."
      ],
      [
        "# Add and update dictionary entries",
        "Assigning a value to a key inserts a new entry or updates an existing entry."
      ],
      [
        "marks[\"Priya\"] = 95",
        "Add a new key-value pair for Priya with 95 marks."
      ],
      [
        "marks[\"Vansh\"] = 96",
        "Update the existing marks associated with Vansh from 90 to 96."
      ],
      [
        "# Remove dictionary entries",
        "The pop() method removes an entry using its key and returns its associated value."
      ],
      [
        "marks.pop(\"Aman\")",
        "Remove the Aman entry from the dictionary."
      ],
      [
        "# Iterate over a dictionary",
        "The items() method provides both keys and values during iteration."
      ],
      [
        "for name, score in marks.items():",
        "Iterate over every dictionary entry. name receives the key and score receives its associated value."
      ],
      [
        "    print(name, score)",
        "Display each student's name and marks."
      ]
    ],
    java: [
      [
        "import java.util.ArrayList;",
        "Import ArrayList, a resizable array implementation of the List interface."
      ],
      [
        "import java.util.HashMap;",
        "Import HashMap, which stores key-value pairs."
      ],
      [
        "import java.util.List;",
        "Import the List interface, which defines common operations for ordered collections."
      ],
      [
        "import java.util.Map;",
        "Import the Map interface, which defines key-value collection behavior."
      ],
      [
        "public class Main {",
        "Declare the Main class. Java code is organized inside classes."
      ],
      [
        "    public static void main(String[] args) {",
        "Define the main method, which is the entry point of the Java program."
      ],
      [
        "        // Create a list",
        "Create an ordered collection of student names."
      ],
      [
        "        List<String> students = new ArrayList<>();",
        "Declare a List of String values and create it using ArrayList. The List interface allows different list implementations to be used."
      ],
      [
        "        students.add(\"Vansh\");",
        "Add Vansh to the end of the list."
      ],
      [
        "        students.add(\"Aman\");",
        "Add Aman to the list."
      ],
      [
        "        students.add(\"Rahul\");",
        "Add Rahul to the list."
      ],
      [
        "        // Access list elements",
        "List elements can be accessed using their indexes."
      ],
      [
        "        System.out.println(students.get(0));",
        "Retrieve the element at index 0 using get(). This returns Vansh."
      ],
      [
        "        // Update and remove elements",
        "ArrayList provides methods for modifying and removing elements."
      ],
      [
        "        students.set(1, \"Aman Sharma\");",
        "Replace the element at index 1 with Aman Sharma."
      ],
      [
        "        students.remove(\"Rahul\");",
        "Remove the first occurrence of Rahul from the list."
      ],
      [
        "        // Iterate over a list",
        "The enhanced for loop can process every element."
      ],
      [
        "        for (String student : students) {",
        "Iterate through the list. student refers to the current String element."
      ],
      [
        "            System.out.println(student);",
        "Display the current student."
      ],
      [
        "        }",
        "Close the enhanced for loop."
      ],
      [
        "        // Create a dictionary-like collection",
        "Java uses Map implementations such as HashMap to store key-value pairs."
      ],
      [
        "        Map<String, Integer> marks = new HashMap<>();",
        "Create a HashMap where String values are keys and Integer values are marks."
      ],
      [
        "        marks.put(\"Vansh\", 90);",
        "Insert a key-value pair associating Vansh with 90 marks."
      ],
      [
        "        marks.put(\"Aman\", 85);",
        "Insert another entry associating Aman with 85 marks."
      ],
      [
        "        marks.put(\"Rahul\", 88);",
        "Insert Rahul's marks."
      ],
      [
        "        // Access and update values",
        "Use get() to retrieve a value and put() to insert or update an entry."
      ],
      [
        "        System.out.println(marks.get(\"Vansh\"));",
        "Retrieve the value associated with the Vansh key."
      ],
      [
        "        marks.put(\"Vansh\", 96);",
        "Update Vansh's marks. If the key already exists, put() replaces its previous value."
      ],
      [
        "        // Remove an entry",
        "The remove() method deletes a key-value pair using its key."
      ],
      [
        "        marks.remove(\"Aman\");",
        "Remove the Aman entry from the map."
      ],
      [
        "        // Iterate over a map",
        "The entrySet() method provides key-value entries for iteration."
      ],
      [
        "        for (Map.Entry<String, Integer> entry : marks.entrySet()) {",
        "Iterate through all map entries. Each entry provides access to its key and value."
      ],
      [
        "            System.out.println(entry.getKey() + \" \" + entry.getValue());",
        "Retrieve and display the key using getKey() and its associated value using getValue()."
      ],
      [
        "        }",
        "Close the map iteration loop."
      ],
      [
        "    }",
        "Close the main method."
      ],
      [
        "}",
        "Close the Main class."
      ]
    ],
    rust: [
      [
        "use std::collections::HashMap;",
        "Import HashMap from Rust's standard library collections module."
      ],
      [
        "fn main() {",
        "Define the main function, which is the entry point of the Rust program."
      ],
      [
        "    // Create a list-like collection",
        "Rust uses Vec, a growable array, for storing an ordered sequence of elements."
      ],
      [
        "    let mut students = vec![\"Vansh\", \"Aman\", \"Rahul\"];",
        "Create a mutable vector using the vec! macro. All elements have the same string slice type."
      ],
      [
        "    // Access elements",
        "Vector elements can be accessed using zero-based indexes."
      ],
      [
        "    println!(\"{}\", students[0]);",
        "Access the first element using index 0. Indexing panics if the index is out of bounds."
      ],
      [
        "    println!(\"{:?}\", students.get(1));",
        "Use get() to access an element safely. It returns Some(reference) when the index exists or None otherwise."
      ],
      [
        "    // Add and update elements",
        "A mutable vector supports methods such as push() for adding elements."
      ],
      [
        "    students.push(\"Priya\");",
        "Add Priya to the end of the vector."
      ],
      [
        "    students[0] = \"Vansh Sharma\";",
        "Update the element at index 0. The vector must be mutable."
      ],
      [
        "    // Remove an element",
        "The remove() method deletes an element at a specified index."
      ],
      [
        "    students.remove(1);",
        "Remove the element at index 1 and shift subsequent elements to fill the gap."
      ],
      [
        "    // Iterate over a vector",
        "A for loop can borrow the vector and process its elements."
      ],
      [
        "    for student in &students {",
        "Iterate over references to the vector's elements. Using &students avoids moving the vector into the loop."
      ],
      [
        "        println!(\"{}\", student);",
        "Display the current student."
      ],
      [
        "    }",
        "Close the for loop."
      ],
      [
        "    // Create a dictionary-like collection",
        "Rust provides HashMap for storing key-value pairs."
      ],
      [
        "    let mut marks = HashMap::new();",
        "Create an empty mutable HashMap. Rust infers its key and value types from the inserted entries."
      ],
      [
        "    marks.insert(\"Vansh\", 90);",
        "Insert a key-value pair associating Vansh with 90 marks."
      ],
      [
        "    marks.insert(\"Aman\", 85);",
        "Insert Aman and his marks."
      ],
      [
        "    marks.insert(\"Rahul\", 88);",
        "Insert Rahul and his marks."
      ],
      [
        "    // Access dictionary values",
        "HashMap provides get() to retrieve a value through its key."
      ],
      [
        "    println!(\"{:?}\", marks.get(\"Vansh\"));",
        "Retrieve Vansh's marks. get() returns an Option containing a reference to the value."
      ],
      [
        "    // Update dictionary values",
        "Inserting a value using an existing key replaces its previous value."
      ],
      [
        "    marks.insert(\"Vansh\", 96);",
        "Update Vansh's marks from 90 to 96."
      ],
      [
        "    // Remove an entry",
        "The remove() method deletes a key-value pair."
      ],
      [
        "    marks.remove(\"Aman\");",
        "Remove the entry associated with Aman. The method returns an Option containing the removed value."
      ],
      [
        "    // Iterate over a HashMap",
        "A for loop can access the keys and values of each map entry."
      ],
      [
        "    for (name, score) in &marks {",
        "Iterate over references to the key-value pairs. name represents a key and score represents its value."
      ],
      [
        "        println!(\"{} {}\", name, score);",
        "Display each student's name and marks."
      ],
      [
        "    }",
        "Close the map iteration loop."
      ],
      [
        "}",
        "Close the main function."
      ]
    ],
    go: [
      [
        "package main",
        "Every executable Go program belongs to a package. The package name main identifies an executable program."
      ],
      [
        "import \"fmt\"",
        "Import the fmt package for formatted input and output."
      ],
      [
        "func main() {",
        "Define the main function, which is the entry point of the Go program."
      ],
      [
        "    // Create a list-like collection",
        "Go commonly uses slices for dynamically sized ordered collections."
      ],
      [
        "    students := []string{\"Vansh\", \"Aman\", \"Rahul\"}",
        "Create a slice of strings containing three student names. Unlike arrays, slices can grow and shrink dynamically."
      ],
      [
        "    // Access elements",
        "Slice elements can be accessed using zero-based indexes."
      ],
      [
        "    fmt.Println(students[0])",
        "Access the first element using index 0."
      ],
      [
        "    fmt.Println(students[len(students)-1])",
        "Use len() to find the slice length and calculate the index of its last element."
      ],
      [
        "    // Add elements",
        "Go provides the built-in append() function for adding elements to slices."
      ],
      [
        "    students = append(students, \"Priya\")",
        "Append Priya to the end of the slice. The returned slice must be assigned because append may allocate a new underlying array."
      ],
      [
        "    // Update and remove elements",
        "Slice elements can be updated through their indexes. Removing an element usually involves combining append() with slicing."
      ],
      [
        "    students[0] = \"Vansh Sharma\"",
        "Replace the first element with Vansh Sharma."
      ],
      [
        "    students = append(students[:1], students[2:]...)",
        "Remove the element at index 1 by joining the elements before and after it. The ... operator expands the second slice into individual arguments."
      ],
      [
        "    // Iterate over a slice",
        "Go provides range for iterating over collection elements."
      ],
      [
        "    for index, student := range students {",
        "Iterate through the slice. index receives the current position and student receives the corresponding value."
      ],
      [
        "        fmt.Println(index, student)",
        "Display the index and student name."
      ],
      [
        "    }",
        "Close the range loop."
      ],
      [
        "    // Create a dictionary-like collection",
        "Go uses maps to store key-value pairs."
      ],
      [
        "    marks := map[string]int{",
        "Create a map with string keys and integer values."
      ],
      [
        "        \"Vansh\": 90,",
        "Associate Vansh with 90 marks."
      ],
      [
        "        \"Aman\":  85,",
        "Associate Aman with 85 marks."
      ],
      [
        "        \"Rahul\": 88,",
        "Associate Rahul with 88 marks."
      ],
      [
        "    }",
        "Close the map literal."
      ],
      [
        "    // Access map values",
        "Map values can be retrieved using their keys."
      ],
      [
        "    fmt.Println(marks[\"Vansh\"])",
        "Retrieve the marks associated with Vansh."
      ],
      [
        "    // Add and update entries",
        "Assigning a value to a key inserts a new entry or replaces an existing value."
      ],
      [
        "    marks[\"Priya\"] = 95",
        "Insert a new entry for Priya."
      ],
      [
        "    marks[\"Vansh\"] = 96",
        "Update Vansh's marks."
      ],
      [
        "    // Remove an entry",
        "Go provides the built-in delete() function for removing map entries."
      ],
      [
        "    delete(marks, \"Aman\")",
        "Remove the entry associated with Aman."
      ],
      [
        "    // Iterate over a map",
        "The range keyword can iterate over map key-value pairs."
      ],
      [
        "    for name, score := range marks {",
        "Iterate through every map entry. name receives the key and score receives its value."
      ],
      [
        "        fmt.Println(name, score)",
        "Display the student name and associated marks."
      ],
      [
        "    }",
        "Close the map iteration loop."
      ],
      [
        "}",
        "Close the main function."
      ]
    ]
  },
  bridge: "Lists and dictionaries represent two fundamental ways of organizing collections of data. Lists store values in an ordered sequence and are useful when elements need to be accessed through their positions. Dictionaries store values using keys and are useful when information needs to be retrieved through an identifier. The names and implementations differ across programming languages. Python provides list and dict directly, Java uses ArrayList and HashMap, C++ uses vector and unordered_map, Rust uses Vec and HashMap, Go uses slices and maps, and JavaScript uses arrays and Map objects. Some implementations also provide additional guarantees. For example, Java's ArrayList supports indexed access, Rust's Vec manages ownership of its elements, and Go slices are descriptors over underlying arrays. Understanding these differences helps developers choose the appropriate collection based on the language and the requirements of their application.",
  predict: {
    question: "After the update, what score is stored for Vansh?",
    answer: "96"
  },
  expected: "Vansh\nVansh Sharma\nPriya\nVansh 96\nRahul 88",
  fix: {
    python: "students = [\"Vansh\", \"Aman\", \"Rahul\"]\n\nstudents.append(\"Priya\")\n\nmarks = {\"Vansh\": 90, \"Aman\": 85, \"Rahul\": 88}\n\nprint(students[5])\nprint(marks[\"Priya\"])",
    java: "import java.util.ArrayList;\nimport java.util.HashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        ArrayList<String> students = new ArrayList<>();\n        students.add(\"Vansh\");\n        students.add(\"Aman\");\n\n        HashMap<String, Integer> marks = new HashMap<>();\n        marks.put(\"Vansh\", 90);\n\n        System.out.println(students.get(5));\n        System.out.println(marks.get(\"Priya\"));\n    }\n}",
    rust: "use std::collections::HashMap;\n\nfn main() {\n    let mut students = vec![\"Vansh\", \"Aman\", \"Rahul\"];\n    let mut marks = HashMap::new();\n\n    marks.insert(\"Vansh\", 90);\n\n    students.push(\"Priya\");\n\n    println!(\"{}\", students[5]);\n    println!(\"{:?}\", marks.get(\"Priya\"));\n}",
    go: "package main\n\nimport \"fmt\"\n\nfunc main() {\n    students := []string{\"Vansh\", \"Aman\", \"Rahul\"}\n    marks := map[string]int{\"Vansh\": 90}\n\n    fmt.Println(students[5])\n    fmt.Println(marks[\"Priya\"])\n}"
  }
};
