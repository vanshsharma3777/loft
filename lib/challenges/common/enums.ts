import { challenge } from "../define";

export default challenge(
  "A hiking sign must point east. Use the Direction enum to print EAST.", "EAST",
  {
    meaning: "The sign points west.",
    cause: "The code picks a valid direction, but it is the opposite of the requested one.",
    hint: "Check which direction the sign stores.",
    steps: ["Check which direction the sign stores.","Replace Direction.WEST with Direction.EAST.","Run the program and check that it prints EAST."],
    avoid: "Test the meaning of the choice even when Java accepts its name.",
  },
  {
    java: [`class Main {
  public static void main(String[] args) {
    Direction sign = Direction.WEST;
    System.out.println(sign);
  }
}
enum Direction { NORTH, EAST, SOUTH, WEST }`, "Direction.WEST", "Direction.EAST"],
  },
);
