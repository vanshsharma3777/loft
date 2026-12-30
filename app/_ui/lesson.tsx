"use client";
import type { lessonLinks } from "@/lib/tracks";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import {
  api,
  type Lesson,
  type Lines,
  languages,
  names,
  type Lang,
} from "./api";
import { Load, Jump, useLang } from "./common";
import Expand, { ChapterRow } from "./expand";
import Editor from "./editor";
import { visualizerFor } from "@/lib/visualizers";
import Player from "./player";
import { info } from "./catalog";
import MarkButton from "./mark";
import Link from "next/link";
import Challenge from "./challenge";
import Code from "./code";
import Comparison from "./components/Comparison";
import DeepCompare from "./components/DeepCompare";
import { deep } from "@/lib/comparisons/deep";
import { hasComparison } from "@/lib/content/common/comparisons";
import LanguagePicker from "./compare/LanguagePicker";
import { authClient } from "./account";
import { useMisses } from "./misses";
import { Replay } from "./replay";

type Neighbors = ReturnType<typeof lessonLinks>;
const rustConnections: Record<string, string> = {
  "conditions": "you built a message, and now a test will choose the message.",
  "match": "you tested one limit, and now you’ll choose among several replies.",
  "loops": "you chose a step, and now you’ll repeat one.",
  "functions": "you repeated a step in a loop, and now you’ll call one by name.",
  "recursion": "you called a function from main, and now a function will call itself.",
  "borrowing": "you handed off a value, and now you’ll lend it for a read.",
  "lists-and-dictionaries": "you read part of a group, and now you’ll look up values by position or name.",
  "structs": "you looked up a mark by name, and now you’ll group several facts about one person.",
  "strings": "you named a number, and now you’ll name and edit text.",
  "ownership": "you edited text, and now you’ll hand that text to a new owner.",
  "slices": "you borrowed a whole greeting, and now you’ll borrow part of a group.",
  "enums": "you grouped several fields, and now you’ll represent one choice at a time.",
  "option-and-result": "you defined choices, and now you’ll use two enums built into Rust.",
  "traits": "you matched different outcomes, and now a type will supply its own behavior.",
  "generics": "you required a method with a trait, and now a trait will limit which types a function accepts.",
  "lifetimes": "you named a type with a parameter, and now you’ll name how references are related.",
  "closures": "you saw how long a borrow lasts, and now a calculation will borrow a nearby fee.",
  "iterators": "you wrote one short calculation, and now you’ll apply one to each score.",
  "modules": "you grouped steps in a calculation, and now you’ll group related functions.",
  "smart-pointers": "you controlled who can call a function, and now you’ll share ownership of a value.",
  "threads": "you shared data within one thread, and now you’ll collect a result from another.",
};
const goConnections: Record<string, string> = {
  "strings": "you gave numbers names, and now you’ll store text.",
  "conditions": "you made a message, and now a test chooses the message.",
  "switch": "you chose one of two paths, and now you’ll choose among several.",
  "loops": "you chose a day, and now you’ll visit several days.",
  "functions": "you repeated a step in one place, and now you’ll call it by name.",
  "recursion": "you called a function from main, and now a function will call itself.",
  "lists-and-dictionaries": "you counted possible orders, and now you’ll keep items in a specific order.",
  "pointers": "you changed an entry by name, and now you’ll change a number through its address.",
  "structs-and-interfaces": "you passed an address, and now you’ll pass a value for what it can do.",
  "methods": "you called a method through an interface, and now you’ll write one that changes its receiver.",
  "embedding": "you gave one type a method, and now a larger type will reuse it.",
  "generics": "you reused a part, and now you’ll reuse a design with different types.",
  "errors": "you chose a type for a box, and now you’ll check whether text can become a number.",
  "defer": "you returned early on an error, and now you’ll arrange cleanup even on that path.",
  "panic-and-recover": "you scheduled cleanup, and now a deferred call will catch a sudden stop.",
  "concurrency": "you isolated one failed job, and now you’ll let two jobs make progress.",
  "mutex-and-waitgroup": "you waited for one message, and now you’ll wait for two workers.",
  "select": "you waited for every gate, and now you’ll take just one ready message.",
  "context": "you checked ready channels, and now one will signal cancellation.",
  "packages": "you imported context, and now you’ll combine tools from two packages.",
  "testing": "you reused package code, and now you’ll check a function before others reuse it.",
};
const pythonConnections: Record<string, string> = {
  strings: "you named numbers, and now you’ll name and join text.",
  conditions: "you built a message, and now a test will choose which message to show.",
  match: "you chose between two paths, and now you’ll choose among several replies.",
  loops: "you chose a step to run once, and now you’ll repeat a step.",
  "lists-and-dictionaries": "you used numbers in order, and now you’ll keep names in order and look up scores.",
  "tuples-and-sets": "you stored a list, and now you’ll keep a fixed group and count distinct items.",
  functions: "you called len to count items, and now you’ll write a function of your own.",
  recursion: "you called a function from outside, and now it will call itself.",
  modules: "you wrote a calculation yourself, and now you’ll reuse one from Python.",
  exceptions: "you used a ready-made calculation, and now you’ll handle a calculation that fails.",
  files: "you dealt with text someone typed, and now you’ll save and read text.",
  oop: "you asked a file to read and write, and now you’ll give your own objects actions.",
  constructors: "you made an account with a starting balance, and now each new object will get its own starting value.",
  encapsulation: "you set a starting value, and now you’ll control how it changes.",
  inheritance: "you kept rules in one class, and now a second class will reuse them.",
  "method-overriding": "you reused a parent’s method, and now you’ll give a child its own version.",
  polymorphism: "you changed how one object responds, and now you’ll ask different objects the same question.",
  abstraction: "you let checkout ask for a fee, and now you’ll hide the steps behind a label.",
  comprehensions: "you put several steps behind one action, and now one line will build a list.",
  closures: "you applied a pricing rule to a list, and now you’ll save a rule for later.",
  decorators: "a function remembered a fee, and now it will remember another function.",
  generators: "you changed how a function runs, and now you’ll let one pause between results.",
  "context-managers": "you saw a function pause, and now you’ll see how a resource gets cleaned up when work ends.",
  threads: "you saw when a file closes, and now you’ll wait for a worker to finish saving.",
  async: "you waited for a worker, and now you’ll pause one task while others can run.",
};
const cppConnections: Record<string, string> = {
  "references": "you repeated a function on smaller problems, and now a function will change your own variable.",
  "pointers": "you gave a box a second name, and now you’ll store its address.",
  "memory": "you followed an address, and now you’ll ask for new memory and return it.",
  "lists-and-dictionaries": "you managed boxes by hand, and now containers will manage them for you.",
  "sets": "you kept items by position and key, and now you’ll keep only the unique ones.",
  "iterators": "you stored values in containers, and now you’ll walk through them with a bookmark.",
  "algorithms": "you moved an iterator yourself, and now ready-made functions will do the walking.",
  "oop": "you used types from the library, and now you’ll design your own.",
  "constructors": "you made an object with a default balance, and now you’ll give each object its own start.",
  "encapsulation": "you set a starting value, and now you’ll control how it changes.",
  "inheritance": "you protected one class’s data, and now a second class will reuse a class.",
  "method-overloading": "you reused methods from a base class, and now one name will accept different inputs.",
  "method-overriding": "you chose a method by its inputs, and now the object itself will choose.",
  "polymorphism": "you replaced a method, and now one function will serve many kinds of object.",
  "abstraction": "you gave a base method a default, and now you’ll require each class to write its own.",
  "templates": "you wrote one function for many classes, and now you’ll write one for many types.",
  "exceptions": "you let the compiler check types, and now you’ll handle problems found while running.",
  "lambdas": "you handled errors in a block, and now you’ll write tiny functions in place.",
  "smart-pointers": "you captured values in a lambda, and now a pointer will look after memory for you.",
  "threads": "you shared ownership of data, and now you’ll run work alongside main.",
};
export default function LessonPage({ links, initial, language }: { initial: Lesson; language: Lang; links: Record<Lang, Neighbors> }) {
  const { topic } = useParams<{ topic: string }>();
  const lang = useLang();
  const load = useCallback(() => api.lesson(topic, lang), [topic, lang]);
  if (topic === initial.id && lang === language) {
    return <LessonView key={topic + lang} lesson={initial} lang={lang} neighbors={links[lang]}
      available={languages.filter(l => links[l] && initial.code[l]?.length)} />;
  }
  return (
    <Load key={topic + lang} load={load}>
      {lesson => <LessonView
        lesson={lesson}
        lang={lang}
        neighbors={links[lang]}
        available={languages.filter(l => links[l] && lesson.code[l]?.length)}
      />}
    </Load>
  );
}
type Props = { lesson: Lesson; lang: Lang };
function LessonView({ lesson, lang, neighbors, available }: Props & { neighbors: Neighbors; available: Lang[] }) {
  const { previous, next } = neighbors ?? {};
  const { id, title, code, guide } = lesson;
  const connection = lang === "rust" ? rustConnections[id] : lang === "go" ? goConnections[id] : lang === "python" ? pythonConnections[id] : lang === "cpp" ? cppConnections[id] : undefined;
  const lines = code[lang];
  const level = info[id]?.[0];
  const [line, choose] = useState(0);
  const visual = visualizerFor(id, lang);
  const comparable = available.filter(l => l !== "cpp");
  const stepped = lang !== "cpp" && hasComparison(id) && comparable.length > 1;
  const compare = id in deep && available.length > 1;
  const sections = [
    ["overview", "Overview"], ["why", "Why it exists"], ["how", "How it works"],
    ["predict", "Predict"], ...(visual ? [["visualize", "Visualizer"]] : []),
    ["understand", "Code line by line"], ...(compare ? [["compare", "Compare"]] : []),
    ["practice", "Practice"],
    ["fix", "Fix it"], ["mistakes", "Common mistakes"], ["uses", "Where it is used"],
  ];
  const [active, setActive] = useState("overview");
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>(".chapter"));
    function update() {
      const bar = document.querySelector("header")?.getBoundingClientRect().bottom ?? 0;
      const menu = document.querySelector(".contents select")?.getBoundingClientRect();
      const top = Math.max(bar, menu?.height && menu.top < bar + 20 ? menu.bottom + 10 : 0);
      const bottom = window.innerHeight;
      const visible = nodes.map(node => {
        const rect = node.getBoundingClientRect();
        return { id: node.id, start: rect.top, height: Math.max(0, Math.min(bottom, rect.bottom) - Math.max(top, rect.top)) };
      });
      const anchor = visible.find(v => "#" + v.id === location.hash && v.height > 0 &&
        (Math.abs(v.start - top) < 55 || (v.start >= top && window.scrollY + bottom >= document.documentElement.scrollHeight - 2)));
      const largest = visible.sort((a,b) => b.height - a.height)[0];
      const end = window.scrollY + bottom >= document.documentElement.scrollHeight - 2;
      setActive(anchor?.id ?? (end ? nodes.at(-1)?.id : largest?.height ? largest.id : undefined) ?? "overview");
    }
    const hash = location.hash.slice(1);
    // Practice and the player can finish loading after a deep link is opened.
    // Follow the target through those size changes until the reader takes over.
    let target = nodes.find(node => node.id === hash);
    function release() { target = undefined; }
    function align() {
      if (target && location.hash === "#" + hash) {
        target.scrollIntoView({ block: "start" });
        if (!nodes.some(node => node.querySelector('.loadingData'))) release();
      }
      update();
    }
    const gestures = ["wheel", "touchstart", "pointerdown", "keydown"];
    gestures.forEach(event => window.addEventListener(event, release, { passive: true }));
    const observer = new ResizeObserver(align);
    nodes.forEach(node => observer.observe(node));
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("hashchange", update);
    return () => {
      gestures.forEach(event => window.removeEventListener(event, release));
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("hashchange", update);
    };
  }, [id, lang]);
  if (!available.includes(lang) || !lines?.length) return <><h1>{title}</h1><p>For the full lesson, choose a language below. </p>
    <div className="controls">{available.map(l =>
      <Link className="primary" key={l} href={"/learn/"+id+"?lang="+l}>{names[l]}</Link>)}</div></>;
  const full = lines.map(([s]) => s).join("\n");
  const listing = <Code lines={lines} active={line} choose={choose}/>;
  const note = <aside aria-live="polite"><small>Line {line+1} / {names[lang]}</small>{lines[line][1]}</aside>;
  const content: Record<string, React.ReactNode> = {
    overview: <>
      <p>{guide.overview}</p>
      <div className="my-[26px] [border:1px_solid_color-mix(in_srgb,var(--yellow)_30%,var(--edge))] [border-left:3px_solid_var(--yellow)]! bg-[color-mix(in_srgb,var(--yellow)_6%,var(--panel))] px-[24px] py-[20px] text-[18px] compact:p-[16px] compact:text-[16px] [&_small]:mb-[6px] [&_small]:text-[color:var(--yellow)]!"><small>Key rule</small>{guide.rule}</div>
      <div className="choices grid grid-cols-[1fr_1fr] gap-[28px] compact:grid-cols-[1fr] compact:gap-[20px] [@media(width>760px)]:[&>div+div]:pl-[28px] [@media(width>760px)]:[&>div+div]:[border-left:1px_solid_var(--edge)] [&_h3]:m-0! [&_h3]:text-[18px]! [&_p]:mt-[6px]! [&_p]:text-[16px]!"><div><h3>When to use</h3><p>{guide.use}</p></div>
        <div><h3>When not to use</h3><p>{guide.avoid}</p></div></div>
    </>,
    why: <p>{guide.why}</p>,
    how: <p>{guide.how}</p>,
    predict: <Predict lesson={lesson} lines={lines}/>,
    visualize: visual && <Player lines={lines} topic={id}/>,
    understand: <>
      <p>Choose a line to see what it does.</p>
      <div className="split">
        {listing}
        {note}
      </div>
    </>,
    compare: compare && <>
      {stepped && <Comparison key={id + lang} topic={id} available={comparable} lang={lang} code={code} />}
      <DeepCompare topic={id} lang={lang} />
      <Link className="primary" href={"/compare/" + id + "?lang=" + lang + "&with=" + available.find(l => l !== lang)}>See the code side by side →</Link>
    </>,
    practice: <Editor topic={id} language={lang} initial={full}/>,
    fix: <Challenge topic={id} language={lang}/>,
    mistakes: <p>{guide.mistakes}</p>,
    uses: <p>{guide.uses}</p>,
  };
  return <>
    <div className="intro [border-bottom:1px_solid_var(--edge)] pt-[10px] pb-[36px] compact:pt-0 compact:pb-[24px] [&_p]:m-[0_0_22px]! [&_p]:max-w-[800px]! [&_p]:text-[clamp(17px,2vw,21px)]!">
      <div className="meta [word-spacing:5px] compact:[word-spacing:0] compact:text-[10px]!"><Jump to="/learn">{neighbors?.group ?? guide.category}</Jump>{level && <><span className="slash"> / </span><span className="level">{level}</span></>}</div>
      <h1 className="m-[24px_0_5px]! text-[clamp(52px,7vw,88px)]! leading-none! compact:text-[clamp(40px,11vw,60px)]!">{title}</h1>
      {previous && <p className="[&_a]:underline! [&_a]:underline-offset-[3px]">
        {connection
          ? <>In <Jump to={"/learn/" + previous.id}>{previous.title}</Jump>, {connection}</>
          : <>After <Jump to={"/learn/" + previous.id}>{previous.title}</Jump>, the next step is {title}.</>}
      </p>}
      <p>{guide.description}</p>
      <div className="tags flex flex-wrap gap-[8px]">{guide.tags.split(",").map(tag=><span key={tag} className="rounded-[999px] [border:1px_solid_var(--tag-edge)] bg-(--tag-fill) px-[14px] py-[6px] text-(--tag-text) shadow-(--tag-shadow) [transition:box-shadow_.2s] supports-[backdrop-filter:blur(1px)]:bg-(--tag-glass) supports-[backdrop-filter:blur(1px)]:backdrop-blur-[12px] hover:shadow-(--tag-hover)">{tag}</span>)}</div>
      {!compare && lang !== "cpp" && comparable.length > 1 && <LanguagePicker topic={id} lang={lang} available={comparable} />}
    </div>
    <div className="reader grid grid-cols-[245px_minmax(0,1fr)] items-start gap-[clamp(30px,5vw,80px)] pt-[42px] [@media(max-width:1020px)]:grid-cols-[200px_minmax(0,1fr)] [@media(max-width:1020px)]:gap-[22px] compact:[display:block] compact:p-0">
      <div className="contents sticky top-[94px] max-h-[calc(100dvh-110px)] overflow-auto compact:top-[97px] compact:z-5 compact:mb-[26px] compact:[border-bottom:1px_solid_var(--edge)] compact:bg-canvas compact:py-[10px]" role="navigation" aria-label="Lesson sections">
        <small className="mb-[18px] text-(--sidebar-label)! compact:hidden!">On this page</small>
        <select className="hidden compact:[display:block] compact:w-full compact:text-accent!" aria-label="Jump to section" value={active} onChange={e=>{
          location.hash=e.target.value;
          document.getElementById(e.target.value)?.focus();
        }}>
          {sections.map(([key,label],i)=><option key={key} value={key}>{number(i)} / {label}</option>)}
        </select>
        {sections.map(([key,label],i)=><a className="flex items-center gap-[14px] [border-left:1px_solid_var(--edge)] px-[14px] py-[9px] text-[14px] text-(--sidebar-link)! [@media(max-width:1020px)]:gap-[9px] [@media(max-width:1020px)]:p-[8px] compact:hidden! [&:is(:hover,[aria-current])]:text-accent! [&:is(:hover,[aria-current])]:border-current! [&:is(:hover,[aria-current])]:bg-[color-mix(in_srgb,var(--primary)_7%,transparent)]" href={"#"+key} key={key} aria-current={active===key?"location":undefined}>
          <span className="opacity-72">{number(i)}</span>{label}</a>)}
      </div>
      <article className="min-w-0">
        {sections.map(([key,label],i)=><section className="chapter scroll-mt-[106px] [border-bottom:1px_solid_var(--edge)] py-[clamp(46px,4vw,56px)] outline-none! first:pt-0! compact:scroll-mt-[176px] compact:py-[38px]" id={key} tabIndex={-1} key={key}>
          <ChapterRow heading={<h2><span>{number(i)}</span>{label}</h2>}>
            {content[key]}
          </ChapterRow>
        </section>)}
        <footer className="lessonEnd m-0! grid! grid-cols-3 items-stretch! gap-[12px] border-0! py-[24px]! [@media(max-width:680px)]:grid-cols-1 [@media(max-width:680px)]:gap-[10px]! [&>.mark]:grid [&>.mark]:gap-[6px] [&>span]:self-center [&>span]:text-center [&>span]:text-muted">
          <Jump to="/learn">← All topics</Jump>
          <MarkButton key={lang + id} topic={id} lang={lang} lessonFooter />
          {next ? <Jump to={"/learn/" + next.id}>Next topic · {next.title} →</Jump>
            : neighbors && <span>End of the available {names[lang]} lessons.</span>}
        </footer>
      </article>
    </div>
  </>;
}
function number(index: number) {
  return String(index + 1).padStart(2,"0");
}
export function Predict({ lesson, lines, showExpandButton = true }: { lesson: Pick<Lesson, "id" | "predict">; lines: Lines; showExpandButton?: boolean }) {
  const lang = useLang();
  const { data, isPending } = authClient.useSession();
  const user = data?.user.id;
  return <Prediction key={JSON.stringify([user, lang, lesson.id])} {...{lesson, lines, showExpandButton, lang, user, isPending}} />;
}

function Prediction({ lesson, lines, showExpandButton, lang, user, isPending }: Parameters<typeof Predict>[0] & {lang: Lang; user?: string; isPending: boolean}) {
  const misses = useMisses(user, lang, [lesson.id]);
  const saved = isPending ? null : misses.lines[0];
  const [selected, select] = useState<number>();
  const [warning, warn] = useState("");
  const [answer, set] = useState(""),
    [message, show] = useState(""),
    [busy, wait] = useState(false);
  const wrong = message === "Not quite.";
  const code = <Code lines={lines} active={wrong ? selected ?? saved ?? undefined : undefined}
    choose={wrong && !busy ? line => {
      select(line);
      warn(misses.save(lesson.id, line) ? "" : "This browser could not save the line.");
    } : undefined}/>;
  const replay = wrong && selected !== undefined && <Replay key={selected} topic={lesson.id} lang={lang} lines={lines} line={selected}/>;
  return (
    <div className="split">
      <Expand showButton={showExpandButton} title={names[lang] + " / Predict"} large={<>{code}<p>{lesson.predict.question}</p>{replay}</>}>
        {code}
      </Expand>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          wait(true);
          try {
            const { correct } = await api.predict(lesson.id, lang, answer);
            show(correct ? "Correct!" : "Not quite.");
            select(undefined);
            if (correct) warn(misses.save(lesson.id, null) ? "" : "Could not clear the saved retry.");
          } catch (err) {
            show(String(err));
          } finally {
            wait(false);
          }
        }}
      >
        <label>
          {lesson.predict.question}
          <input
            readOnly={busy}
            required
            maxLength={200}
            value={answer}
            onChange={(e) => {
              set(e.target.value);
              show("");
            }}
          />
        </label>
        <button className="primary" disabled={busy || isPending || !answer.trim()} data-busy={busy}>
          Check answer
        </button>
        <p role="status" className={message === "Correct!" ? "success" : message ? "error" : ""}>{message}</p>
        {saved !== null && lines[saved] && message !== "Correct!" && <p>Line {saved + 1} saved for retry in Learn on this browser. A correct answer clears it.</p>}
        {warning && <p role="alert">{warning}</p>}
        {wrong && <p>Pick the first line where you got lost. We’ll save it for later.</p>}
        {wrong && (
          <div className="controls">
            {visualizerFor(lesson.id, lang) ? <Jump to={"/learn/" + lesson.id + "#visualize"}>Watch it run</Jump> : <a href="#understand">Review the code</a>}
            <button
              type="button"
              onClick={(e) => {
                show("");
                set("");
                e.currentTarget.form?.querySelector("input")?.focus();
              }}
            >
              Try again
            </button>
          </div>
        )}
      </form>
      {replay}
    </div>
  );
}
