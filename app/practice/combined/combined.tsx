"use client";

import { useCallback, useState } from "react";
import { useSearchParams } from "next/navigation";
import { api, names, type Lang } from "@/app/_ui/api";
import { Jump, Load, useLang } from "@/app/_ui/common";
import Editor from "@/app/_ui/editor";
import Code from "@/app/_ui/code";

export default function Combined() {
  const lang = useLang();
  const asked = Number(useSearchParams().get("level"));
  const n = [2, 3].includes(asked) ? asked : 1;
  const load = useCallback(async () => {
    const stage = (await api.progress(lang)).levels[n - 1];
    const starter = stage.unlocked ? (await api.bill(lang, "open", n)).code : null;
    return { stage, starter };
  }, [lang, n]);
  return <>
    <small>{names[lang]} / Level {n}</small>
    <Load key={lang + n} load={load}>{({ stage, starter }) => <>
      <h1>{stage.title}</h1>
      {starter ? <>
        <p>{stage.task}</p>
        <p>Input: first how many numbers there are, then one whole number per line.</p>
        <Bill n={n} lang={lang} starter={starter} completed={stage.completed} gaveUp={stage.gaveUp}/>
      </> : <>
        <p>This level is locked. Your progress page shows what is still needed.</p>
        <Jump to="/progress" className="primary">View progress →</Jump>
      </>}
    </>}</Load>
  </>;
}

function Bill({ n, lang, starter, completed, gaveUp }: {
  n: number; lang: Lang; starter: string; completed: boolean; gaveUp: boolean;
}) {
  const [passed, setPassed] = useState(completed);
  const [givenUp, setGivenUp] = useState(gaveUp);
  const [count, setCount] = useState(0);
  const [solution, setSolution] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const hints = n > 1 ? ["Read every number inside the loop.", "Test the empty case: a count of 0.", "Check the exact limit in the task before you print."] : [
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
      const result = await api.bill(lang, unlocked ? "solution" : "give-up", n);
      if (!unlocked) setGivenUp(true);
      setSolution(result.code);
    } catch {
      setError("Could not load the solution. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  return <>
    <Editor topic={n === 1 ? "combined" : "combined-" + n} language={lang} initial={starter} combined={{ onPass: () => setPassed(true) }}/>
    {passed ? <p className="success" role="status">✓ Completed in {names[lang]}</p> :
      givenUp && <p>You gave up. Pass the checks to earn completion.</p>}
    <div className="controls">
      {count < hints.length && <button onClick={() => setCount(count + 1)}>Hint {count + 1} of {hints.length}</button>}
      {!solution && <button disabled={busy} data-busy={busy} onClick={reveal}>{unlocked ? "View solution" : "Give up"}</button>}
      <Jump to="/progress">View Progress →</Jump>
    </div>
    <div aria-live="polite">{hints.slice(0, count).map(h => <p className="hint" key={h}>{h}</p>)}</div>
    {error && <p role="alert" className="error">{error}</p>}
    {solution && <><h2>Solution</h2><Code lines={solution.split("\n").map(line => [line, ""])}/></>}
  </>;
}
