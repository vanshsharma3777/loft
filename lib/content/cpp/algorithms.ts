import type { Topic } from "../../content";

export const cppAlgorithms: Topic = {
  id: "algorithms",
  title: "Algorithms",
  guide: {
    category: "Standard library",
    tags: "std::sort,std::find,std::accumulate",
    description: "The standard library already knows how to sort, search, count and add. Give it the start and end of your data.",
    overview: "Algorithms are ready-made functions that work on a range: everything from one iterator up to, but not including, another. Most live in <algorithm>, and totals such as accumulate live in <numeric>.",
    rule: "Pass begin() and end() from the same container. A search such as find returns end() when nothing matches, so check for that before using the result.",
    use: "Use an algorithm whenever its name says what you want: sort, find, count, reverse, max_element or accumulate.",
    avoid: "Do not force a long chain of algorithms where a few lines of a plain loop are clearer. Do not use std::sort on a set or map, which keep their own order.",
    why: "Writing your own sort takes many lines and is easy to get wrong. The library versions are tested, fast, and tell the reader your intention in one word.",
    how: "sort rearranges the times from smallest to largest. find walks the range and returns an iterator to the first 64. Subtracting begin() turns that iterator into a position. accumulate starts at 0 and adds every item.",
    mistakes: "Forgetting the include gives a confusing compile error. Using the result of find without comparing it with end() reads past the data when the value is missing.",
    uses: "Leaderboards, searching stock, totalling bills, finding the largest reading, and filtering records.",
  },
  realWorld: "A coach has four race times. Which is fastest, where is 64, and what is the total?",
  idea: "Name the job, then give the range.",
  bridge: "Python has sorted(), sum() and index(). C++ does the same with functions that take a start and an end.",
  predict: { question: "What three numbers are printed?", answer: "55 2 249" },
  expected: "55 2 249",
  code: {
    cpp: [
      ["#include <algorithm>", "This gives us std::sort and std::find. They work on a range of items."],
      ["#include <iostream>", "This brings in the input and output tools. std::cout needs them."],
      ["#include <numeric>", "This gives us std::accumulate. It adds up a range."],
      ["#include <vector>", "This gives us std::vector. It holds the race times."],
      ["int main() {", "The program starts running here. The braces hold its steps."],
      ["    std::vector<int> times = {72, 55, 64, 58};", "Store four times in seconds. They are not in order yet."],
      ["    std::sort(times.begin(), times.end());", "Sort the whole range from smallest to largest. The vector itself is rearranged."],
      ["    auto found = std::find(times.begin(), times.end(), 64);", "Look for the first 64. found is an iterator that points at it."],
      ["    int position = found - times.begin();", "Count the steps from the start to found. That is the index of 64."],
      ["    int total = std::accumulate(times.begin(), times.end(), 0);", "Add every time, starting from 0. The result is one number."],
      ["    std::cout << times.front() << \" \" << position << \" \" << total << \"\\n\";", "Print the fastest time, the position of 64 and the total. front means the first item."],
      ["}", "main ends here. The vector frees its own memory."],
    ],
  },
  fix: {
    cpp: `#include <algorithm>
#include <iostream>
#include <vector>
int main() {
    std::vector<int> times = {72, 55, 64};
    std::cout << times.front() << "\\n";
}`,
  },
};
