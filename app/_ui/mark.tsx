"use client";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { authClient, SignIn } from "./account";
import type { Lang } from "./api";
import SignInDialog from "./components/SignInDialog";

export default function MarkButton({ topic, lang, initial, onSaved, lessonFooter }: {
  topic: string; lang: Lang; initial?: boolean; onSaved?: () => void; lessonFooter?: boolean;
}) {
  const router = useRouter();
  const { data } = authClient.useSession();
  const userId = data?.user.id;
  const [done, setDone] = useState(initial ?? false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (initial !== undefined || !userId) return;
    fetch("/api/progress?lang=" + lang)
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(p => setDone(p.done.includes(topic)))
      .catch(() => setError(true));
  }, [initial, userId, lang, topic]);

  async function toggle() {
    if (!userId) return dialog.current?.showModal();
    const next = !done;
    setDone(next); setBusy(true); setError(false);
    try {
      const res = await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-time-zone": Intl.DateTimeFormat().resolvedOptions().timeZone },
        body: JSON.stringify({ language: lang, topic, done: next }),
      });
      if (!res.ok) throw new Error();
      if (onSaved) onSaved();
      else if (initial !== undefined) router.refresh();
    } catch { setDone(!next); setError(true); }
    setBusy(false);
  }

  return <div className="mark">
    <button className="inline-flex items-center gap-[8px] aria-checked:text-success! aria-checked:border-success!" type="button" role="checkbox" aria-checked={done} disabled={busy} data-busy={busy} onClick={toggle}>
      <span className="size-[20px] rounded-full [border:2px_solid_currentColor] text-center leading-[16px]" aria-hidden>{done ? "✓" : ""}</span>
      {lessonFooter ? (done ? "Completed" : "Mark as completed") : (done ? "Done" : "Mark as done")}
    </button>
    {error && <small role="alert" className="error">Could not save. Try again.</small>}
    <SignInDialog ref={dialog} />
  </div>;
}
