"use client";
import { useEffect, useState } from "react";

type Stats = { total: number; online: number; seconds: number; totalSeconds: number };
export default function Visitors({ showStats }: { showStats: boolean }) {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    let visitor = localStorage.getItem("visitor");
    if (!visitor) localStorage.setItem("visitor", (visitor = crypto.randomUUID()));
    const id = crypto.randomUUID();

    async function ping() {
      if (document.hidden) return;
      const res = await fetch("/api/visits", { method: "POST", body: JSON.stringify({ id, visitor }) }).catch(() => null);
      if (res?.ok) setStats(await res.json());
    }
    ping();
    const timer = setInterval(ping, 30_000);
    return () => clearInterval(timer);
  }, []);

  if (!showStats || !stats) return null;
  return (
    <footer className="flex w-full justify-center!">
      <p aria-live="off">
        🟢 {stats.online} online · {stats.total} visitors · average visit {Math.floor(stats.seconds / 60)}m {stats.seconds % 60}s
      </p>
    </footer>
  );
}
