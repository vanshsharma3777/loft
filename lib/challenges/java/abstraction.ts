import type { Challenge } from "../define";

export default {
  goal: "Create a drum and print its sound through the shared instrument method.",
  expected: "Boom",
  meaning: "Java cannot create an abstract Instrument.",
  cause: "Instrument leaves sound unfinished. Drum provides the missing method.",
  hint: "Keep the variable type and change the class after new to Drum.",
  steps: [
    "Keep the variable type and change the class after new to Drum.",
    "Replace new Instrument() with new Drum()",
    "Run the program and check the output."
  ],
  avoid: "Create an object of a class that supplies every required method.",
  broken: `class Main {
    public static void main(String[] args) {
        Instrument instrument = new Instrument();
        System.out.println(instrument.play());
    }
}
abstract class Instrument {
    abstract String sound();
    String play() { return sound(); }
}
class Drum extends Instrument {
    String sound() { return "Boom"; }
}`,
  fixed: `class Main {
    public static void main(String[] args) {
        Instrument instrument = new Drum();
        System.out.println(instrument.play());
    }
}
abstract class Instrument {
    abstract String sound();
    String play() { return sound(); }
}
class Drum extends Instrument {
    String sound() { return "Boom"; }
}`
} satisfies Challenge;
