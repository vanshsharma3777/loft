import type { Lang } from "../content";

export type DeepComparison = { idea: string; question: string; languages: Partial<Record<Lang, [how: string, watch: string, line: string]>> };

export const deep: Record<string, DeepComparison> = {
  variables: { idea: "A variable gives a value a name, so you can use it again. The big differences are who decides the type, and whether the value may change later.", question: "Can the name change, and can its type change?", languages: {
    python: ["You just write the name and the value. Python finds the type while the program runs, and the same name may later hold a different type.", "Nothing stops you from putting text where a number was. The mistake only appears when that line runs.", "price = 40"],
    go: [":= creates a name and works out its type once. After that the type cannot change, though the value can.", "A local variable that you create but never use stops the program from building.", "price := 40"],
    rust: ["let creates a name that cannot change. You add mut when you really need to change it, so changes are easy to spot.", "Changing a value made without mut does not compile. Writing let again makes a new variable that hides the old one.", "let mut price = 40;"],
    java: ["You normally write the type first. Inside a method, var can work it out for you, but the type still stays fixed.", "A local variable must get a value before you read it, or the compiler stops you.", "int price = 40;"],
    cpp: ["You write the type first, or use auto to let the compiler work it out. const stops later changes.", "A local int with no starting value holds an unreliable value. Always give it one.", "int price = 40;"] } },
  strings: { idea: "A string holds text. Languages differ in whether text can change in place, and in what counting its length really counts.", question: "Can the text change in place?", languages: {
    python: ["Text cannot be changed in place. Every change builds a new string. f-strings put values inside text clearly.", "Joining many pieces with + in a long loop can be slow. Collect them and use join instead.", "name = \"Mira\""],
    go: ["A string is a fixed run of bytes. strings.Builder is the usual way to build long text.", "len counts bytes, not letters. A letter outside basic English may use several bytes.", "name := \"Mira\""],
    rust: ["String owns text that can grow. &str is a borrowed view of text that already exists.", "You cannot take one letter with name[0], because a letter may use several bytes. Use chars() to walk the letters.", "let name = String::from(\"Mira\");"],
    java: ["A String never changes. Methods return a new one, and StringBuilder is used for repeated joining.", "== asks whether two names point to the same object. Use equals to compare the letters.", "String name = \"Mira\";"],
    cpp: ["std::string owns its text and can change in place. + joins and == compares the letters.", "size() counts bytes. Single quotes mean one character, and double quotes mean text.", "std::string name = \"Mira\";"] } },
  conditions: { idea: "A condition lets the program choose a path. Every language has if and else, but they disagree about what may be used as the question.", question: "What counts as true?", languages: {
    python: ["A colon and indentation mark each path, and elif adds more questions. Empty text, empty lists and zero count as false.", "Because many values count as false, check is None when you really mean a missing value.", "if total >= 50:"],
    go: ["No round brackets are needed, but braces are. The question must be true or false.", "else must sit on the same line as the closing brace before it.", "if total >= 50 {"],
    rust: ["The question must be a bool. if can also produce a value that you store directly.", "A number is not treated as true or false. Write the comparison you mean.", "if total >= 50 {"],
    java: ["The question sits in round brackets and must be a boolean.", "Without braces only the next statement belongs to the if. Braces avoid that surprise.", "if (total >= 50) {"],
    cpp: ["The question sits in round brackets. Numbers are also accepted, where zero means false.", "Writing = instead of == stores a value and may still compile. Turn compiler warnings on.", "if (total >= 50) {"] } },
  switch: { idea: "switch picks one path from several fixed values, and reads better than a long chain of if. Python and Rust use match for this job.", question: "Does one case run into the next?", languages: {
    go: ["Only the matching case runs. One case can list several values, and no break is needed.", "If you want to continue into the next case, you must ask with fallthrough.", "switch choice {"],
    java: ["The arrow form runs only the matching branch and can also produce a value. The older colon form continues into later cases.", "In the colon form, a missing break runs the next case too.", "switch (choice) {"],
    cpp: ["switch works with whole numbers, characters and enums, but not with std::string.", "Execution continues into the next case unless you write break or return.", "switch (choice) {"] } },
  match: { idea: "match compares a value with patterns and runs the first one that fits. It does the job of switch, and can also pull data apart.", question: "Must every possibility be handled?", languages: {
    python: ["case lists a pattern, and case _ catches everything else. It needs Python 3.10 or newer.", "If nothing matches and there is no case _, nothing runs and no error is shown.", "match choice:"],
    rust: ["Each arm has a pattern and a result. match can produce a value.", "The compiler requires every possibility to be covered. _ covers the rest.", "match choice {"] } },
  loops: { idea: "A loop repeats work. Some languages walk through items, and others count with a start, a stop rule and a step.", question: "Is the last number included?", languages: {
    python: ["for walks through the items of a list or a range. while repeats as long as a question is true.", "range stops before its second number, so range(1, 4) gives 1, 2 and 3.", "for i in range(1, 4):"],
    go: ["for is the only loop word. It counts, acts like while, or walks a collection with range.", "Check whether your stop rule needs < or <=.", "for i := 1; i <= 3; i++ {"],
    rust: ["for walks a range or a collection. loop repeats until you break, and while checks a question.", "1..4 stops before 4, while 1..=3 includes 3.", "for i in 1..=3 {"],
    java: ["There is a counting for, a for-each form for collections, while and do-while.", "Going one step past the end of an array throws an error while running.", "for (int i = 1; i <= 3; i++) {"],
    cpp: ["It has the counting for, a range for over collections, while and do-while.", "Reading past the end may not show any error, but the result is unreliable.", "for (int i = 1; i <= 3; i++) {"] } },
  functions: { idea: "A function names a job so you can reuse it. It takes inputs and may send back a result.", question: "Who checks the input and result types?", languages: {
    python: ["def creates a function. Type hints are optional notes and are not enforced when the program runs.", "Without return the function gives back None.", "def add(a, b):"],
    go: ["func states each input type and the result type. A function can return several values, often a result and an error.", "A function with a result type must return on every path.", "func add(a int, b int) int {"],
    rust: ["fn states input types, and -> states the result. A last line without a semicolon is returned.", "Adding a semicolon to that last line throws the value away and causes a type error.", "fn add(a: i32, b: i32) -> i32 {"],
    java: ["Functions live in classes and are called methods. static lets main call one without an object.", "Methods may share a name if their parameter lists differ.", "static int add(int a, int b) {"],
    cpp: ["The result type comes first. Inputs are copied unless you ask for a reference with &.", "Changing a copied input does not change the caller's variable.", "int add(int a, int b) {"] } },
  recursion: { idea: "A recursive function calls itself on a smaller problem. Every language needs a base case that stops the calls.", question: "What happens if the calls go too deep?", languages: {
    python: ["The function calls itself by name. Whole numbers can grow very large.", "Python stops at about 1000 nested calls by default and raises RecursionError.", "return n * fact(n - 1)"],
    go: ["Recursion looks like any other call, and the stack grows as it is needed.", "Without a base case the stack keeps growing until the program stops.", "return n * fact(n-1)"],
    rust: ["The result type must be written. The last expression can be the recursive call.", "Very deep recursion overflows the stack. A fixed size number can also overflow.", "n * fact(n - 1)"],
    java: ["A method calls itself. Each call waits for the next one to return.", "Very deep recursion throws StackOverflowError, and int overflows without a warning.", "return n * fact(n - 1);"],
    cpp: ["The idea is the same, with types written out.", "Very deep recursion usually crashes, and an int that grows too large is not reliable.", "return n * fact(n - 1);"] } },
  "lists-and-dictionaries": { idea: "A list keeps items in order. A dictionary, or map, finds a value by its key.", question: "Does the map remember an order?", languages: {
    python: ["list grows with append, and dict stores key and value pairs.", "A dict keeps the order in which keys were added. A missing key raises an error, and get avoids that.", "marks = [70, 80]"],
    go: ["A slice grows with append, and a map is made with make or written directly.", "Map order is not fixed. A missing key gives a zero value, so use the second result to check.", "marks := []int{70, 80}"],
    rust: ["Vec grows with push, and HashMap stores pairs.", "HashMap order is not fixed. get returns an Option, so you must handle a missing key.", "let mut marks = vec![70, 80];"],
    java: ["ArrayList grows with add, and HashMap stores pairs with put.", "HashMap promises no order, and get returns null for a missing key.", "List<Integer> marks = new ArrayList<>();"],
    cpp: ["std::vector grows with push_back, and std::map keeps keys sorted.", "Using map[key] on a missing key creates it. Use find to only look.", "std::vector<int> marks = {70, 80};"] } },
  arrays: { idea: "An array holds a fixed number of values side by side. The first index is 0.", question: "What happens past the end?", languages: {
    java: ["An array knows its length, and every access is checked while the program runs.", "A wrong index throws ArrayIndexOutOfBoundsException.", "int[] temps = {18, 21, 23};"],
    cpp: ["A plain array has a fixed size and does not check indexes. std::array and at() are safer choices.", "Reading past the end is undefined behaviour. It may seem to work and still be wrong.", "int temps[3] = {18, 21, 23};"] } },
};
