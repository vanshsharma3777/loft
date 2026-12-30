import type { Lang } from "./content";
import type { run } from "./run";

// This module is used only by the server and the runner checks.
const templates: Record<Lang, string> = {
  python: `count = int(input())
total = 0
for _ in range(count):
    price = int(input())
    # Add this price to total.

# Apply the discount here.
print(total)`,
  go: `package main

import "fmt"

func main() {
    var count int
    fmt.Scan(&count)
    total := 0
    for i := 0; i < count; i++ {
        var price int
        fmt.Scan(&price)
        // Add this price to total.
    }
    // Apply the discount here.
    fmt.Println(total)
}`,
  rust: `use std::io::{self, BufRead};

fn main() {
    let stdin = io::stdin();
    let mut lines = stdin.lock().lines();
    let count: usize = lines.next().unwrap().unwrap().trim().parse().unwrap();
    let mut total: i64 = 0;
    for _ in 0..count {
        let price: i64 = lines.next().unwrap().unwrap().trim().parse().unwrap();
        // Add this price to total.
    }
    // Apply the discount here.
    println!("{}", total);
}`,
  cpp: `#include <iostream>

int main() {
    int count;
    std::cin >> count;
    long long total = 0;
    for (int i = 0; i < count; i++) {
        long long price;
        std::cin >> price;
        // Add this price to total.
    }
    // Apply the discount here.
    std::cout << total << "\\n";
}`,
  java: `import java.util.Scanner;

class Main {
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);
        int count = input.nextInt();
        long total = 0;
        for (int i = 0; i < count; i++) {
            long price = input.nextLong();
            // Add this price to total.
        }
        // Apply the discount here.
        System.out.println(total);
    }
}`,
};

export function shopCode(language: Lang, reveal = false) {
  const starter = templates[language];
  if (!reveal) return starter;
  const end = language === "java" || language === "rust" || language === "cpp" ? ";" : "";
  const indent = language === "java" ? "        " : "    ";
  const discount = language === "python"
    ? "if total > 500:\n    total -= total // 10"
    : (language === "java" || language === "cpp" ? "if (total > 500)" : "if total > 500") +
      " {\n" + indent + "    total -= total / 10" + end + "\n" + indent + "}";
  return starter.replace(/(#|\/\/) Add this price to total\./, "total += price" + end)
    .replace(/(#|\/\/) Apply the discount here\./, discount);
}

const bills = [
  { stdin: "0\n", expected: "0" },
  { stdin: "3\n89\n0\n126\n", expected: "215" },
  { stdin: "2\n225\n275\n", expected: "500" },
  { stdin: "1\n501\n", expected: "451" },
  { stdin: "4\n400\n99\n26\n234\n", expected: "684" },
];

export async function checkBill(language: Lang, code: string, execute: typeof run) {
  for (const bill of bills) {
    const result = await execute(language, code, bill.stdin);
    if (!result.ok || result.stdout.trim() !== bill.expected) {
      // Keep test data and any echoed stdin out of the response.
      return { passed: false, ok: result.ok, stdout: "", stderr: "", line: result.line,
        hint: result.ok ? "Check your total with zero items and on both sides of 500."
          : "Your program stopped. Use Run with your own input to see the error." };
    }
  }
  return { passed: true, ok: true, stdout: "All checks passed.", stderr: "", line: null, hint: null };
}
