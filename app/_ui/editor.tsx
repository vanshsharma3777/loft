"use client";
import WorkspaceLayout from "./components/Workspace";
import Loader from "./components/Loader";
import { useCallback, useEffect, useState } from "react";
import { api, names, outcomeText, type Challenge, type Result, type Lang } from "./api";
import { Jump, Load } from "./common";
import Expand from "./expand";
import Scroll, { useEdges } from "./scroll";

type Props = {
  initial: string;
  language: Lang;
  topic: string;
  task?: Challenge;
  restored?: string;
  combined?: { onPass: () => void };
};

export default function Editor(props: Props) {
  const key = ["learnstack", props.topic, props.language, props.combined ? "shop-bill-v1" : props.task ? "challenge-v1" : "practice"].join(".");
  const load = useCallback(
    async () => ({ code: localStorage.getItem(key) ?? props.initial }),
    [key, props.initial],
  );
  return <Load key={key} load={load}>
    {draft => <Workspace {...props} draft={draft.code} storage={key}/>}
  </Load>;
}

function Workspace({
  language, topic, initial, task, restored, draft, storage, combined,
}: Props & { draft: string; storage: string }) {
  const [stdin, setStdin] = useState("3\n120\n180\n300");
  const [code, setCode] = useState(draft);
  const [busy, setBusy] = useState(false);
  const [doing, setDoing] = useState("");
  const [message, setMessage] = useState("");
  const [url, setUrl] = useState("");
  const [result, setResult] = useState<Result>();
  const [attempt, setAttempt] = useState(task?.attempt);
  const area = useEdges<HTMLTextAreaElement>();
  const expandedArea = useEdges<HTMLTextAreaElement>();
  const open = attempt?.outcome === "open";

  useEffect(() => {
    if (!attempt) return;
    // Mirror the server count. Editing browser storage cannot unlock a solution.
    try {
      localStorage.setItem(storage + ".chances", String(attempt.left));
    } catch {
      // The authoritative count is still saved on the server.
    }
  }, [storage, attempt]);

  function clear() {
    setMessage("");
    setUrl("");
    setResult(undefined);
  }
  function edit(value: string) {
    clear();
    setCode(value);
    try {
      localStorage.setItem(storage, value);
    } catch {
      setMessage("Could not save this draft. Copy it before leaving.");
    }
  }
  async function execute(action: "run" | "share" | "submit" | "give-up") {
    if (action === "give-up" && !confirm("Give up this challenge? You can see the solution, but this attempt will not count as complete.")) return;
    clear();
    setDoing(action);
    setBusy(true);
    try {
      const source = { language, code };
      if (action === "give-up") {
        setAttempt(await api.finish(topic, language));
      } else if (action === "share") {
        const { id } = await api.share(source);
        const link = location.origin + "/s/" + id;
        setUrl(link);
        try {
          await navigator.clipboard.writeText(link);
          setMessage("Link copied.");
        } catch {
          setMessage("Copy this link.");
        }
      } else if (action === "run") {
        setResult(await api.run(source, task ? topic : undefined, combined ? stdin : undefined));
      } else {
        const check = await api.submit(topic, source);
        if (check.receipt) setAttempt(await api.finish(topic, language, check.receipt));
        else if (check.attempt) setAttempt(check.attempt);
        if (combined && check.passed) combined.onPass();
        setResult(check);
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Connection lost. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  function workspace(large: boolean) {
    return (
    <>
      {task && attempt && <>
        <p><b>Goal</b> {task.goal}</p>
        <div className={[notice, "[font:13px/1.6_var(--mono),monospace] [&_span:last-child]:text-(--challenge-alert)"].join(" ")}>
          <span>Expected output: <b>{task.displayOutput}</b></span>
          <span aria-live="polite">Chances left: {attempt.left}</span>
        </div>
        <p className="in-[.chapter]:[font:13px/1.6_var(--mono),monospace]!">Run as often as you like. Only “Check my fix” uses a chance.</p>
      </>}
      {combined && <label className="my-[16px] [display:block] [&_textarea]:[display:block] [&_textarea]:h-[8em]! [&_textarea]:w-full! [&_textarea]:min-h-0! [&_textarea]:px-[14px]! [&_textarea]:py-[10px]! [&_textarea]:[font:16px/1.5_var(--mono)]!">
        <small>Input for Run · one number per line</small>
        <textarea rows={4} maxLength={5000} value={stdin} spellCheck={false} readOnly={busy}
          onChange={e => { clear(); setStdin(e.target.value); }} />
      </label>}
      <WorkspaceLayout>
        <div>
          <small>{names[language]} / Editor</small>
          <textarea ref={large ? expandedArea : area} className="scrollArea" wrap="off"
            maxLength={20000} aria-label={task ? "Fix code" : "Code"}
            autoCapitalize="off" autoCorrect="off" spellCheck={false}
            readOnly={busy} value={code} onChange={e => edit(e.target.value)}/>
        </div>
        <div>
          <small>Output</small>
          <Scroll label="Output" className="console" key={busy ? "busy" : "ready"}>
            <div role="status" className={message === "Link copied." ? "success" : message && !url ? "error" : undefined}>
              {busy ? <Loader label={doing === "run" ? "Running your code…" : doing === "share" ? "Creating your link…" : "Checking your answer…"} /> : message || (!result ? "Run the code to see its output." : "")}
              {result && <>
                {combined && result.passed && <p className="success">Correct! Your program passed.</p>}
                {result.passed === false && result.ok && <p className="error">The output does not match.</p>}
                {result.hint && <p className="hint">
                  {result.line && <span className="error">Line {result.line} — </span>}
                  {topic === "home-recursion" && restored && code === initial
                    ? "There is no stopping rule. Restore the base case to stop at 1."
                    : result.hint}
                </p>}
                <pre>{result.stdout || (result.ok && result.passed !== false ? "No output." : "")}</pre>
                {result.stderr && <details><summary>Raw error</summary><pre>{result.stderr}</pre></details>}
              </>}
            </div>
            {url && <input aria-label="Share link" readOnly value={url} onFocus={e => e.target.select()}/>}
          </Scroll>
        </div>
      </WorkspaceLayout>
      <div className="controls flex flex-wrap items-center gap-[10px]!">
        <button disabled={busy || !code.trim()} className="primary" data-busy={busy && doing === "run"} onClick={() => execute("run")}>
          ▶ {restored && code === initial ? "Run broken code" : "Run"}
        </button>
        <button disabled={busy} onClick={() => {
          if (code === initial || confirm("Replace your edited code with the starting code?")) edit(initial);
        }}>Reset</button>
        <button disabled={busy || !code.trim()} data-busy={busy && doing === "share"} onClick={() => execute("share")}>Share</button>
        {restored && <button disabled={busy || code === restored} onClick={() => {
          if (code === initial || confirm("Replace your edits with the full example?")) edit(restored);
        }}>{topic === "home-recursion" ? "Restore base case" : "Restore example"}</button>}
        {combined && <button disabled={busy || !code.trim()} data-busy={busy && doing === "submit"} onClick={() => execute("submit")}>Check answer</button>}
        {open && <>
          <button disabled={busy || !code.trim()} data-busy={busy && doing === "submit"} onClick={() => execute("submit")}>Check my fix</button>
          <button disabled={busy} onClick={() => execute("give-up")}>Give up</button>
        </>}
      </div>
      {attempt && !open && <div className={[notice, "verdict"].join(" ")} role="status">
        <span className={attempt.outcome === "solved" ? "success" : ""}>{outcomeText[attempt.outcome]}</span>
        <a className="primary" target="_blank" rel="noopener noreferrer"
          href={"/learn/" + topic + "/solution?lang=" + language}>View solution</a>
        {attempt.outcome === "solved" && <Jump to="/progress">View Progress →</Jump>}
      </div>}
      <p>Runs on Judge0 CE. Leave out secrets.</p>
    </>
    );
  }
  return (
    <Expand editor title={names[language] + (task ? " / Fix it" : " / Practice")} large={workspace(true)}>
      {workspace(false)}
    </Expand>
  );
}

const notice = "flex flex-wrap items-center justify-between gap-[10px] py-[14px] [border-block:1px_solid_var(--edge)]";
