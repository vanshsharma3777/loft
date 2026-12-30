import type { Topic } from "../../content";

export const cppListsAndDictionaries: Topic = {
  id: "lists-and-dictionaries",
  title: "Vectors and maps",
  guide: {
    category: "Standard library",
    tags: "std::vector,std::map,Containers",
    description: "A vector keeps items in order and can grow. A map finds a value by its key, such as a mark by a student's name.",
    overview: "std::vector is a row of values of one type, numbered from 0, that grows when you add to it. std::map stores pairs of a key and a value. You look up the value using the key instead of a position, and the map keeps its keys in sorted order.",
    rule: "Use push_back to add to a vector and name[index] to read it. Use map[key] = value to add or replace a pair. Reading map[key] for a missing key adds it, so use count(key) to check first.",
    use: "Choose a vector for a sequence you visit in order, such as a queue of names. Choose a map when you search by a label, such as a name or product code.",
    avoid: "Do not use a map just to number items 0, 1, 2; a vector does that better. Avoid reading past the end of a vector with [], because C++ will not stop you. at(index) checks and reports the error.",
    why: "A plain array has a fixed size, and finding a student by name in it means checking each place yourself. These two containers grow as needed and manage their own memory.",
    how: "push_back puts a name at the end of the vector. erase removes one, and later names move left. In the map, marks[\"Vansh\"] = 96; finds the key Vansh and replaces its old value. erase(\"Aman\") removes that pair.",
    mistakes: "A misspelled key, even a capital letter, is a different key. marks[\"vansh\"] then quietly creates a new entry worth 0. Another mistake is using index size() when the last item is at size() - 1.",
    uses: "Shopping carts, high score tables, phone books, word counts and almost every program that handles more than one item.",
  },
  realWorld: "A teacher keeps a class list and a mark book. How can scores stay tied to names?",
  idea: "Vector: find by position. Map: find by key.",
  bridge: "A vector is like a Python list and a map is like a dictionary, but every item must have the declared type.",
  predict: { question: "What is printed?", answer: "Rahul 96" },
  expected: "Rahul 96",
  code: {
    cpp: [
      ["#include <iostream>", "This brings in the input and output tools. std::cout needs them."],
      ["#include <map>", "This gives us std::map. It stores keys with their values."],
      ["#include <string>", "This gives us std::string. Names are text."],
      ["#include <vector>", "This gives us std::vector. It is a list that can grow."],
      ["int main() {", "The program starts running here. The braces hold its steps."],
      ["    std::vector<std::string> students = {\"Vansh\", \"Aman\"};", "Make a vector of text with two names. Vansh is at index 0 and Aman is at index 1."],
      ["    students.push_back(\"Rahul\");", "push_back adds a name at the end. The vector now holds three names."],
      ["    std::map<std::string, int> marks;", "Make an empty map. Each text key will have one whole-number mark."],
      ["    marks[\"Vansh\"] = 90;", "Add the key Vansh with the value 90. The square brackets take a key, not a position."],
      ["    marks[\"Aman\"] = 85;", "Add a second pair. The map keeps its keys in alphabetical order."],
      ["    marks[\"Vansh\"] = 96;", "Vansh already exists. The new value replaces 90."],
      ["    students.erase(students.begin() + 1);", "Remove the name at index 1. Rahul moves left to take its place."],
      ["    marks.erase(\"Aman\");", "Remove Aman by key. The mark is removed with it."],
      ["    std::cout << students[1] << \" \" << marks[\"Vansh\"] << \"\\n\";", "Read the second name and the mark for Vansh. This prints Rahul 96."],
      ["}", "main ends here. Both containers free their own memory."],
    ],
  },
  fix: {
    cpp: `#include <iostream>
#include <map>
#include <string>
int main() {
    std::map<std::string, int> marks;
    marks["Vansh"] = 90;
    std::cout << marks["vansh"] << "\\n";
}`,
  },
};
