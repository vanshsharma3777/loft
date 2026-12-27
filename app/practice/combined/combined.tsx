"use client";

import { useCallback, useState } from "react";
import { api, names, type Lang } from "@/app/_ui/api";
import { Jump, Load, useLang } from "@/app/_ui/common";
import Editor from "@/app/_ui/editor";
import Code from "@/app/_ui/code";

export default function Combined() {
  const lang = useLang();
  const load = useCallback(async () => {
    const { combined } = await api.progress(lang);
    const starter = combined.unlocked ? (await api.bill(lang, "open")).code : null;
    return { combined, starter };
  }, [lang]);
  return <>
    <small>{names[lang]} / Combined exercise</small>
    <h1>Shop bill calculator</h1>
    <Load key={lang} load={load}>{({ combined, starter }) => <>
      <p>{combined.verified} of {combined.needs} required topics verified in {names[lang]}</p>
      {starter ? <>
        <p>{combined.task}</p>
        <p>For example, 120 + 180 + 300 makes 600. Take off 60 and print 540.</p>
        <p>Run uses your input. Check answer tries several other bills. You can try as often as you like.</p>
        <Bill lang={lang} starter={starter} completed={combined.completed} gaveUp={combined.gaveUp}/>
      </> : <>
        <p>Pass four different Fix it exercises in {names[lang]} to unlock this task.</p>
        <Jump to="/learn" className="primary">Browse topics →</Jump>
      </>}
    </>}</Load>
  </>;
}

function Bill({ lang, starter, completed, gaveUp }: {
  lang: Lang; starter: string; completed: boolean; gaveUp: boolean;
}) {
  const [passed, setPassed] = useState(completed);
  const [givenUp, setGivenUp] = useState(gaveUp);
  const [count, setCount] = useState(0);
  const [solution, setSolution] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const hints = [
    "Start at zero. Add each price to total inside the loop. With no items, total stays zero.",
    "After the loop, check whether total > 500. A bill of exactly 500 stays unchanged.",
    "Subtract " + (lang === "python" ? "total // 10" : "total / 10") + " from total. Print the result once.",
  ];
  const unlocked = passed || givenUp;
  async function reveal() {
    if (!unlocked && !confirm("Give up and see the solution? This will not mark the exercise complete. You can still try again.")) return;
    setBusy(true);
    setError("");
    try {
      const result = await api.bill(lang, unlocked ? "solution" : "give-up");
      if (!unlocked) setGivenUp(true);
      setSolution(result.code);
    } catch {
      setError("Could not load the solution. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  return <>
    <Editor topic="combined" language={lang} initial={starter} combined={{ onPass: () => setPassed(true) }}/>
    {passed ? <p className="success" role="status">✓ Completed in {names[lang]}</p> :
      givenUp && <p>You gave up. Pass the checks to earn completion.</p>}
    <div className="controls">
      {count < hints.length && <button onClick={() => setCount(count + 1)}>Hint {count + 1} of {hints.length}</button>}
      {!solution && <button disabled={busy} onClick={reveal}>{unlocked ? "View solution" : "Give up"}</button>}
      <Jump to="/progress">View Progress →</Jump>
    </div>
    <div aria-live="polite">{hints.slice(0, count).map(h => <p className="hint" key={h}>{h}</p>)}</div>
    {error && <p role="alert" className="error">{error}</p>}
    {solution && <><h2>Solution</h2><Code lines={solution.split("\n").map(line => [line, ""])}/></>}
  </>;
}
