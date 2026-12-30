import type { Topic } from "../../content";

export const cppSets: Topic = {
  id: "sets",
  title: "Sets",
  guide: {
    category: "Standard library",
    tags: "std::set,Unique values,count",
    description: "A set keeps each value only once. It answers two questions quickly: is this here, and how many different things are there?",
    overview: "std::set is a container that refuses duplicates. Insert the same name twice and it still holds one copy. It also keeps its values in sorted order, whatever order you added them in.",
    rule: "Use insert to add, count to ask whether a value is present (1 means yes, 0 means no), erase to remove, and size to count the different values.",
    use: "Use a set to remove repeats, to remember what you have already seen, or to check membership often.",
    avoid: "A set has no positions, so you cannot write guests[0]. If order of arrival or repeats matter, use a vector. If order does not matter at all, std::unordered_set is often faster.",
    why: "A door scanner may read the same guest pass twice. Counting every scan gives the wrong number of guests. A set does the duplicate check for you.",
    how: "Each insert first looks for the value. If it is missing, the set puts it in its sorted place. If it is already there, nothing changes. count then searches the set and reports 1 or 0.",
    mistakes: "Expecting a set to remember the order you inserted items is a common mistake. So is using a vector when you wanted unique values, which counts every repeat.",
    uses: "Unique visitors, tags on a post, words already checked, and lists of permissions.",
  },
  realWorld: "Guests scan passes at a door, sometimes twice. How many different guests came in?",
  idea: "Adding something that is already in a set changes nothing.",
  bridge: "It is like a Python set, but std::set keeps its values sorted.",
  predict: { question: "What two numbers are printed?", answer: "2 1" },
  expected: "2 1",
  code: {
    cpp: [
      ["#include <iostream>", "This brings in the input and output tools. std::cout needs them."],
      ["#include <set>", "This gives us std::set. It holds values without repeats."],
      ["#include <string>", "This gives us std::string. Guest names are text."],
      ["int main() {", "The program starts running here. The braces hold its steps."],
      ["    std::set<std::string> guests;", "Make an empty set of names. Nothing has been scanned yet."],
      ["    guests.insert(\"Asha\");", "Scan Asha. The set now holds one name."],
      ["    guests.insert(\"Ben\");", "Scan Ben. He is new, so the set holds two names."],
      ["    std::string lateScan = \"Asha\";", "One more pass is scanned. Its name is stored in lateScan."],
      ["    guests.insert(lateScan);", "Try to add that name. A name already in the set is ignored."],
      ["    std::cout << guests.size() << \" \" << guests.count(\"Ben\") << \"\\n\";", "Print how many different guests there are, then whether Ben is inside. A 1 means yes."],
      ["}", "main ends here. The set frees its own memory."],
    ],
  },
  fix: {
    cpp: `#include <iostream>
#include <string>
#include <vector>
int main() {
    std::vector<std::string> guests;
    guests.push_back("Asha");
    guests.push_back("Ben");
    guests.push_back("Asha");
    std::cout << guests.size() << "\\n";
}`,
  },
};
