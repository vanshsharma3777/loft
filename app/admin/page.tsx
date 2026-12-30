"use client";
import { useState } from "react";
import { authClient } from "../_ui/account";
import Loader from "../_ui/components/Loader";

const box = "rounded-2xl border border-white/15 bg-white/5 p-5";
const input = "rounded-xl border border-white/20 bg-black/30 p-3";
const button = "cursor-pointer rounded-full border border-cyan-400/50 bg-cyan-400/15 px-6 py-2.5";

export default function AdminPage() {
  const { data: session, isPending } = authClient.useSession();
  const [items, setItems] = useState<Record<string, unknown>[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function login(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const body = JSON.stringify(Object.fromEntries(new FormData(e.currentTarget)));
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/admin", { method: "POST", headers: { "Content-Type": "application/json" }, body });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message ?? "Could not load feedback.");
      setItems(json.data);
    } catch (err) {
      setError((err as Error).message);
    }
    setBusy(false);
  }

  if (isPending) return <Loader size="page" label="Checking your session…" />;

  if (!session)
    return (
      <div className={`${box} mx-auto my-16 max-w-sm text-center`}>
        <h1>Admin</h1>
        <button className={button} onClick={() => authClient.signIn.social({ provider: "google", callbackURL: "/admin" })}>
          Sign in with Google
        </button>
      </div>
    );

  if (busy) return <Loader size="page" label="Loading feedback…" />;

  if (!items)
    return (
      <form onSubmit={login} className={`${box} mx-auto my-16 flex max-w-sm flex-col gap-3`}>
        <h1>Admin login</h1>
        <input name="username" required placeholder="Username" aria-label="Username" className={input} />
        <input name="password" type="password" required placeholder="Password" aria-label="Password" className={input} />
        <button className={button}>Enter</button>
        {error && <p role="alert" className="text-red-400">{error}</p>}
      </form>
    );

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-4 py-10">
      <h1>Welcome, {session.user.name}</h1>
      {items.length === 0 && <p className={box}>No feedback yet.</p>}
      {items.map((item, i) => (
        <article key={i} className={box}>
          {Object.entries(item).filter(([key]) => key !== "id").map(([key, value]) => (
            <p key={key} className="break-words whitespace-pre-wrap">
              <span className="opacity-60">{key}: </span>{String(value ?? "—")}
            </p>
          ))}
        </article>
      ))}
    </div>
  );
}
