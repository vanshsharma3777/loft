import type { Lang } from "./content";
const special: Record<Lang, string> = { python: "oop", java: "oop", go: "concurrency", rust: "borrowing", cpp: "oop" };

export function levels(language: Lang) {
  return [
    { n: 1, page: "combined", save: "shop-bill", passes: 3, needs: ["variables", "conditions", "loops"], title: "Shop bill",
      task: "Add the prices. If the total is over 500, subtract one tenth, dropping the remainder. Print the final amount." },
    { n: 2, page: "combined-2", save: "level-2", passes: 5, needs: ["functions", "lists-and-dictionaries"], title: "Student report",
      task: "The numbers are marks. Print the average (whole number, 0 if there are none). On the next line, print how many are 40 or more." },
    { n: 3, page: "combined-3", save: "level-3", passes: 8, needs: [special[language]], title: "Bank account",
      task: "The numbers are deposits (positive) and withdrawals (negative). Start at 0. Skip any change that would make the balance negative. Print the final balance." },
  ];
}
