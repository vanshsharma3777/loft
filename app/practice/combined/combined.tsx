"use client";
import { useCallback } from "react";
import { api, names } from "@/app/_ui/api";
import { Jump, Load, useLang } from "@/app/_ui/common";
import Editor from "@/app/_ui/editor";

export default function Combined() {
  const lang = useLang();
  const load = useCallback(() => api.progress(lang), [lang]);
  return <>
    <small>{names[lang]} / Practice</small>
    <h1>Combined exercise</h1>
    <Load key={lang} load={load}>{({ combined }) => combined.unlocked ?
      <><p>{combined.task}</p><Editor topic="combined" language={lang} initial="" combined/></> :
      <><p>Pass four exercises in {names[lang]} to unlock this task.</p>
        <Jump to="/learn" className="primary">Browse topics →</Jump></>}
    </Load>
  </>;
}
