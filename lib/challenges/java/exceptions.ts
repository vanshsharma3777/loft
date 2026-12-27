import type { Challenge } from "../define";

export default {
  goal: "Share 12 biscuits among zero guests. Catch the division error and print No guests.",
  expected: "No guests",
  meaning: "The program stops when it divides by zero.",
  cause: "Whole-number division by zero raises ArithmeticException. The current catch only handles invalid number text.",
  hint: "Change the kind of exception named in catch.",
  steps: [
    "Change the kind of exception named in catch.",
    "Replace NumberFormatException with ArithmeticException",
    "Run the program and check the output."
  ],
  avoid: "Check which operation failed before choosing the exception to handle.",
  broken: `class Main {
    public static void main(String[] args) {
        int guests = 0;
        try {
            System.out.println(12 / guests);
        } catch (NumberFormatException error) {
            System.out.println("No guests");
        }
    }
}`,
  fixed: `class Main {
    public static void main(String[] args) {
        int guests = 0;
        try {
            System.out.println(12 / guests);
        } catch (ArithmeticException error) {
            System.out.println("No guests");
        }
    }
}`
} satisfies Challenge;
