import type { Topic } from "../../content";

export const lambdas: Topic = {
  guide: {
    category: "Advanced",
    tags: "Lambda,Input,Function",
    description: "A shop wraps each order for a fee of 2. How can you keep that calculation under a name and apply it to a price later?",
    overview: "A lambda is a short way to write an action. Here the action takes a price and gives back a new price. The arrow separates the input on the left from the calculation on the right.",
    rule: "The type on the left of the equals sign must describe one action. For a single calculation after the arrow, Java sends the result back automatically.",
    use: "Use a lambda for a short rule you want to pass around, such as a fee that changes by delivery choice.",
    avoid: "When a rule needs many steps or a long explanation, give it a named method. A reader can then look up that method on its own.",
    why: "The price and the rule are separate. You can choose a wrapping rule first and apply it when the customer picks an item.",
    how: "Read price -> price + 2 as take a price and add two. Saving the rule does no calculation yet. Calling apply with 10 gives the rule its input.",
    mistakes: "Do not confuse the rule with its result. Printing the rule itself does not run it. Use apply and give it a number.",
    uses: "A photo tool can keep a rule for making a picture brighter. A shop can keep a separate rule for each discount.",
  },
  id: "lambdas",
  title: "Lambdas",
  realWorld: "A shop wraps each order for a fee of 2. How can you keep that calculation under a name and apply it to a price later?",
  idea: "The type on the left of the equals sign must describe one action. For a single calculation after the arrow, Java sends the result back automatically.",
  bridge: "Python writes lambda price: price + 2. Java uses an arrow and a type that describes the input and result.",
  predict: { question: "What price appears after wrapping an item that costs 10?", answer: "12" },
  expected: "12",
  code: {
    java: [
      [
        "import java.util.function.Function;",
        "An import lets us use a tool by its short name. Function is a Java interface that describes an action with one input and one result."
      ],
      [
        "class Main {",
        "A class groups related code under one name. Main holds the starting steps of this program."
      ],
      [
        "  public static void main(String[] args) {",
        "Java starts in main. Public and static let Java call it directly, and void means it sends nothing back. String[] args holds any words supplied at startup."
      ],
      [
        "    Function<Integer, Integer> wrap = price -> price + 2;",
        "Function describes one action. The first Integer names a whole number going in and the second names a whole number coming out. The arrow says to add two to the price."
      ],
      [
        "    int total = wrap.apply(10);",
        "The method apply runs the rule with 10 as price. Store the result in total."
      ],
      [
        "    System.out.println(total);",
        "Print the new price. The fee is already included."
      ],
      [
        "  }",
        "This brace ends main. There are no more steps to run."
      ],
      [
        "}",
        "This closes the Main class. Its starting steps are complete."
      ],
    ],
  },
  fix: {
    java: `import java.util.function.Function;
class Main {
  public static void main(String[] args) {
    Function<Integer, Integer> bonus = score -> score + 2;
    System.out.println(bonus.apply(6));
  }
}`,
  },
};
