import type { Topic } from "../../content";

export const cppReferences: Topic = {
  id: "references",
  title: "References",
  guide: {
    category: "Memory",
    tags: "Reference,&,Pass by reference",
    description: "A reference is a second name for a value that already exists. It lets a function change your score instead of a copy of it.",
    overview: "Normally, int b = a; makes a new box and copies the number into it. Writing int& b = a; makes no new box at all. It gives the box called a a second name, b. Reading or changing b is exactly the same as reading or changing a.",
    rule: "Write & after the type to make a reference, and give it a value on the same line. Once a reference is tied to a variable, it stays tied to it for its whole life.",
    use: "Use a reference when a function must change the caller's value. Use const type& when a function only reads something large, such as a long string or list, and copying it would waste time.",
    avoid: "A small value that the function only reads, such as one int, can simply be copied. Never return a reference to a variable created inside the function, because that variable is gone when the function ends.",
    why: "A function normally receives copies of its inputs. If addBonus gets a copy of your score, it adds the bonus to the copy and your real score stays the same. A reference lets the function work on the original.",
    how: "int& nickname = points; ties the name nickname to the box of points. In void addBonus(int& score), the & means score becomes another name for whatever variable you pass in. No number is copied, so changes are seen by the caller.",
    mistakes: "Leaving out & in a parameter is the most common one. The program still compiles and runs, but the original never changes. Another is expecting nickname = other; to re-aim the reference. It only copies the value of other into the original box.",
    uses: "Updating game scores, filling in a record, swapping two values, and passing big text or lists to a function without copying them.",
  },
  realWorld: "A teacher adds bonus marks to a student's score. How can a function change the real score and not a photocopy?",
  idea: "A reference is another name for the same box, not a new box.",
  bridge: "In Python and Java you pass a number and the caller's number never changes. C++ lets you choose: copy the value, or add & and share it.",
  predict: { question: "What is printed?", answer: "55" },
  expected: "55",
  code: {
    cpp: [
      ["#include <iostream>", "This brings in the input and output tools. We need them to use std::cout."],
      ["void addBonus(int& score) {", "addBonus takes a reference to a whole number. The & means score is another name for the caller's variable."],
      ["    score += 5;", "Add five through the reference. The caller's variable changes, because there is no copy."],
      ["}", "The function ends here. The name score disappears, but the changed number stays."],
      ["int main() {", "The program starts running at main. The braces hold its steps."],
      ["    int points = 40;", "Make a box called points. It holds 40."],
      ["    int& nickname = points;", "nickname is a second name for points. No new box is made."],
      ["    nickname += 10;", "Add ten using the nickname. points is now 50, since both names mean one box."],
      ["    addBonus(points);", "Pass points to the function. Inside it, score refers to points, which becomes 55."],
      ["    std::cout << points << \"\\n\";", "Print the original variable. Both changes are still there, so it shows 55."],
      ["}", "This brace ends main. The program is finished."],
    ],
  },
  fix: {
    cpp: `#include <iostream>
void addStamp(int stamps) {
    stamps += 1;
}
int main() {
    int card = 3;
    addStamp(card);
    std::cout << card << "\\n";
}`,
  },
};
