"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { type Frame, type Lang, type Lines, names, languages } from "./api";
import { useLang, Jump } from "./common";
import { Predict } from "./lesson";
import Player from "./player";
import Editor from "./editor";
import Code from "./code";

type Example = { id: string; title: string; lines: Lines; predict: { question: string } };
type Props = {
  frames?: Frame[];
  examples: Record<Lang | "borrowing", Example | null>;
  comparison: Partial<Record<Lang, Lines>>;
};

const demos = {
  go: {
    intro: "Two gates count visitors. A mutex lets only one gate update the count at a time. A WaitGroup waits for both gates to finish.",
    problem: "Why does the counter get stuck?",
    hint: "The first gate keeps the lock. Put mu.Unlock() back after the count changes so the second gate can enter.",
    breakCode: (code: string) => code.replace("mu.Unlock()", "// mu.Unlock()"),
  },
  python: {
    intro: "A tuple keeps every pass scanned at the door. A set keeps each pass just once. Change the last scan and watch the count.",
    problem: "Why are repeat visits counted?",
    hint: "The code counts every scan. Use set(scans) to keep each pass just once.",
    breakCode: (code: string) => code.replace("set(scans)", "scans"),
  },
  java: {
    intro: "A function can call itself with a smaller number. Watch the calls stack up, then return one by one when the number reaches 1.",
    problem: "What if it never stops?",
    hint: "The stopping rule is missing. Restore the base case so the function returns 1 when n reaches 1.",
    breakCode: (code: string) => code.replace(/^ *if \(n <= 1\).*[\r\n]+/m, ""),
  },
  rust: {
    intro: "Moving a string gives it a new owner. Switch to Borrowing to see how another name can read the text while the owner keeps it.",
    problem: "Can the old owner still use the string?",
    hint: "The string moved from first to second. Print second instead of first.",
    breakCode: (code: string) => code.replace("{second}", "{first}"),
  },
  borrowing: {
    intro: "The string belongs to s. The reference &s lets view read the text without taking ownership.",
    problem: "Why can’t the text change yet?",
    hint: "The code changes s while view still needs it. Add the exclamation mark before borrowing the text.",
    breakCode: (code: string) => code.replace(/(    s\.push_str.*)\n(    let view.*)/, "$2\n$1"),
  },
};

const differences = {
  python: "Python uses two assignments. The numbers tell Python what kind of values to store.",
  go: "Go uses := to create price and qty together. Each name gets the value in the same position.",
  java: "Java uses int to say that price and qty hold whole numbers.",
  rust: "Rust uses let to give each number a name. The values stay fixed unless you add mut.",
};

export default function Demo(props: Props) {
  const lang = useLang();
  return <Featured key={lang} {...props} lang={lang} />;
}

function Featured({ examples, comparison, frames, lang }: Props & { lang: Lang }) {
  const [borrow, setBorrow] = useState(false);
  const key = lang === "rust" && borrow ? "borrowing" : lang;
  const lesson = examples[key];
  const demo = demos[key];
  const router = useRouter();
  const compare = comparison[lang];
  const full = lesson?.lines.map(([line]) => line).join("\n") ?? "";
  const broken = demo.breakCode(full);
  return (
    <>
      <div className="homeIntro">
        <section className="hero">
          <h1>
            <strong><span>L</span>earn. <span>O</span>bserve.</strong>{" "}
            <strong><span>F</span>eel. <span>T</span>ry.</strong>
          </h1>
          <p>At loft, you learn one idea and watch the code run line by line.
            Change an input to get a feel for how it works. Then try a challenge on your own.</p>
          <small>{names[lang]} / {lang === "rust" ? "Ownership and Borrowing" : lesson?.title ?? "Live example"}</small>
          {lang === "rust" && <div className="switcher" style={{ justifyContent: "center", marginTop: 12 }} role="group" aria-label="Rust example">
            <button aria-pressed={!borrow} onClick={() => setBorrow(false)}>Ownership</button>
            <button aria-pressed={borrow} onClick={() => setBorrow(true)}>Borrowing</button>
          </div>}
          <p aria-live="polite">{lesson ? demo.intro : "This example is unavailable right now. You can still open the lessons below."}</p>
        </section>
        {lesson && <Player key={lesson.id} lines={lesson.lines} topic={lesson.id} initialFrames={frames} home />}
        <div className="start"><Jump to="/learn" className="primary">Start learning →</Jump></div>
      </div>
      {compare?.length ? <section className="band">
        <small>01 / Compare</small>
        <h2>One problem, different languages.</h2>
        <p>Two tickets cost 40 each. See how each language stores the price and quantity, then multiplies them.</p>
        <div className="switcher">
          {languages.map(l => <button key={l} data-lang={l} aria-pressed={lang === l}
            onClick={() => router.replace("/?lang=" + l, { scroll: false })}>{names[l]}</button>)}
        </div>
        <div className="split">
          <Code active={compare.findIndex(([line]) => line.includes("price"))} lines={compare} />
          <aside>
            <small>What changed in {names[lang]}?</small>
            {differences[lang]}
            <p><Link href={"/learn/variables?lang=" + lang + "&compare=choose#compare"}>Compare with another language →</Link></p>
          </aside>
        </div>
      </section> : null}
      {lesson && <>
        <section className="band">
          <small>02 / Predict</small>
          <h2>Guess the output.</h2>
          <p>Read the original {lesson.title} example. What will it print?</p>
          <Predict showExpandButton={false} key={lesson.id} lesson={lesson} lines={lesson.lines} />
        </section>
        <section className="band">
          <small>03 / Break it</small>
          <h2>{demo.problem}</h2>
          <p>{demo.hint}</p>
          <Editor key={lesson.id} topic={"home-" + lesson.id} initial={broken} restored={full} language={lang} />
        </section>
        <section className="band">
          <small>How it works</small>
          <h2>Five steps to learn a new idea.</h2>
          <div className="loop">
            {["Problem", "Predict", "Watch", "Change", "Fix"].map((label, i) => (
              <Jump key={label} to={"/learn/" + lesson.id + "#" + ["overview", "predict", "visualize", "practice", "fix"][i]}>
                <small>0{i + 1}</small>{label} ↗
              </Jump>
            ))}
          </div>
        </section>
      </>}
    </>
  );
}
