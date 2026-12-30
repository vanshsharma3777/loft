import type { Challenge } from "../define";
import { cppMethodOverloading } from "../../content/cpp/method-overloading";

const broken = cppMethodOverloading.fix.cpp!;

export default {
  id: "method-overloading",
  goal: "Add a rectangle version of area and print 10.",
  expected: "10",
  meaning: "The compiler cannot find an area that takes two numbers.",
  cause: "Only the one-input version of area exists.",
  hint: "Write a second area with width and height.",
  steps: ["Read the call shapes.area(2, 5).", "Add int area(int width, int height) { return width * height; } to the class.", "Run the program and check the output."],
  avoid: "Each way of calling a method needs a matching parameter list.",
  broken,
  fixed: broken.replace("return side * side; }", "return side * side; }\n    int area(int width, int height) { return width * height; }"),
} satisfies Challenge & { id: string };
