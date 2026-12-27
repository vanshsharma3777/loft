"use client";

import { useCallback } from "react";
import { api, type Lang } from "./api";
import { Load } from "./common";
import Editor from "./editor";

export default function Challenge({ topic, language }: { topic: string; language: Lang }) {
  const load = useCallback(() => api.challenge(topic, language), [topic, language]);
  return <Load key={topic + language} load={load}>{task =>
    <Editor topic={topic} language={language} initial={task.broken} task={task}/>
  }</Load>;
}
