import { useSyncExternalStore } from "react";
import type { Lang } from "./api";

const event = "loft:prediction";
function subscribe(refresh: () => void) {
  window.addEventListener(event, refresh);
  window.addEventListener("storage", refresh);
  return () => {
    window.removeEventListener(event, refresh);
    window.removeEventListener("storage", refresh);
  };
}

export function useMisses(user: string | undefined, lang: Lang, topics: string[]) {
  const prefix = JSON.stringify(["loft:miss", user ?? null, lang]);
  const snapshot = useSyncExternalStore(subscribe, () => {
    try {
      return topics.map(id => localStorage.getItem(prefix + id) ?? "").join(",");
    } catch { return ""; }
  }, () => "");
  const records = snapshot.split(",");
  return {
    lines: topics.map((_, i) => records[i] && /^\d+$/.test(records[i]) ? Number(records[i]) : null),
    save(topic: string, line: number | null) {
      try {
        if (line === null) localStorage.removeItem(prefix + topic);
        else localStorage.setItem(prefix + topic, String(line));
        window.dispatchEvent(new Event(event));
        return true;
      } catch { return false; }
    },
  };
}
