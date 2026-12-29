"use client";

import Workspace from "@/app/_ui/components/Workspace";
import { useCallback } from "react";
import { useParams } from "next/navigation";
import { api, names, outcomeText, type Lines } from "@/app/_ui/api";
import { Jump, Load, useLang } from "@/app/_ui/common";
import Code from "@/app/_ui/code";

export default function Solution() {
  const { topic } = useParams<{ topic: string }>();
  const language = useLang();
  const load = useCallback(() => api.solution(topic, language), [topic, language]);
  const back = <Jump to={"/learn/" + topic + "#fix"}>← Back to Fix it</Jump>;
  return <Load load={load} key={topic + language}>{data => {
    if (data.locked) return <>
      <h1>Solution locked</h1>
      <p>Solve the challenge, give up or use all three chances to see the solution.</p>
      {back}
    </>;
    const broken = data.broken.split("\n");
    const fixed = data.fixed.split("\n");
    const changed = broken.flatMap((s, i) => s === fixed[i] ? [] : [i]);
    const lines = (code: string[]): Lines => code.map(s => [s, ""]);
    return <article className="solution [&_a]:text-accent [&_ol]:pl-[22px] [&_li]:my-[10px]">
      <small>{names[language]} / {topic}</small>
      <h1>Solution</h1>
      <p>{outcomeText[data.attempt.outcome]}</p>
      <p><b>Goal</b> {data.goal}</p>
      <Workspace>
        <div><small>Broken code</small><Code lines={lines(broken)} changed={changed}/></div>
        <div><small>Fixed code</small><Code lines={lines(fixed)} changed={changed}/></div>
      </Workspace>
      <h2>What went wrong</h2><p>{data.meaning}</p>
      <h2>Why it happened</h2><p>{data.cause}</p>
      <h2>How to fix it</h2>
      <ol>{data.steps.map(step => <li key={step}>{step}</li>)}</ol>
      <h2>How to avoid it</h2><p>{data.avoid}</p>
      {back}
    </article>;
  }}</Load>;
}
