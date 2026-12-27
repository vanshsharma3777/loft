"use client";
import type { ReactNode } from "react";
import { PreferredLang } from "./common";
import type { Lang } from "./api";

export default function Preference({ language, children }: { language: Lang; children: ReactNode }) {
  return <PreferredLang.Provider value={language}>{children}</PreferredLang.Provider>;
}
