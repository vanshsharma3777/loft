"use client";
import { isBaseCase } from "./api";
import { useRouter } from "next/navigation";
import { api, names, languages } from "./api";
import { Load, useLang, Jump } from "./common";
import { Predict, differences } from "./lesson";
import Player from "./player";
import Editor from "./editor";
import Code from "./code";

const load = () => api.lesson("recursion");
export default function Demo({ children }: { children: React.ReactNode }) {
  const lang = useLang(),
    router = useRouter();
  return (
    <Load load={load}>
      {(lesson) => {
        const lines = lesson.code[lang];
        if (!lines?.length)
          return <p>No example available for {names[lang]}.</p>;
        const full = lines.map(([line]) => line).join("\n");
        const broken = lines
          .filter(([line]) => !isBaseCase(line))
          .map(([line]) => line)
          .join("\n");
        const highlight = lines.findIndex(([line]) =>
          lang === "rust"
            ? line.includes("n * fact")
            : lang === "java"
              ? line.includes("class Main")
              : line.includes("fact(n"),
        );
        return (
          <>
            <div className="homeIntro">
              {children}
              <Player lines={lines} home />
              <div className="start">
                <Jump to="/learn" className="primary">
                  Start learning →
                </Jump>
              </div>
            </div>
            <section className="band">
              <small>01 / Compare</small>
              <h2>One problem, different languages.</h2>
              <p>
                Multiply 4 × 3 × 2 × 1. This is called the factorial of 4. Try
                another language to see what changes.
              </p>
              <div className="switcher">
                {languages.map((l) => (
                  <button
                    key={l}
                    data-lang={l}
                    aria-pressed={lang === l}
                    onClick={() =>
                      router.replace("/?lang=" + l, { scroll: false })
                    }
                  >
                    {names[l]}
                  </button>
                ))}
              </div>
              <div className="split">
                <Code active={highlight} lines={lines} />
                <aside>
                  <small>What changed in {names[lang]}?</small>
                  {differences[lang]}
                  <p>
                    <Jump to="/compare/recursion">Compare all four →</Jump>
                  </p>
                </aside>
              </div>
            </section>
            <section className="band">
              <small>02 / Predict</small>
              <h2>Guess the output.</h2>
              <p>
                Output is what the program shows you. What number will you see?
              </p>
              <Predict showExpandButton={false} key={lang} lesson={lesson} lines={lines} />
            </section>
            <section className="band">
              <small>03 / Break it</small>
              <h2>What if it never stops?</h2>
              <p>
                Recursion means a function runs itself. We removed its stopping
                rule, called the base case. Run the code, then put the rule
                back.
              </p>
              <Editor
                topic="home-recursion"
                initial={broken}
                restored={full}
                language={lang}
              />
            </section>
          </>
        );
      }}
    </Load>
  );
}
