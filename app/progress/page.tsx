import { Suspense } from "react";
import { desc, eq } from "drizzle-orm";
import Link from "next/link";
import { db } from "@/lib/db";
import { activityDays } from "@/lib/schema";
import { currentUser } from "@/lib/identity";
import { getProgress } from "@/lib/store";
import { track } from "@/lib/tracks";
import { localDay, streakFor } from "@/lib/activity";
import { preferredLanguage } from "@/lib/preference";
import { LANGS, type Lang } from "@/lib/content";
import { SignIn } from "../_ui/account";
import MarkButton from "../_ui/mark";

type Props = { searchParams: Promise<{ lang?: string }> };

export default function Page(props: Props) {
  return <Suspense fallback={<p role="status">Loading your progress…</p>}><Dashboard {...props} /></Suspense>;
}

async function Dashboard({ searchParams }: Props) {
  const user = await currentUser();
  if (!user) return <><h1>Your progress</h1><p>Sign in to see your progress.</p><SignIn /></>;
  const query = (await searchParams).lang;
  const lang = LANGS.includes(query as Lang) ? (query as Lang) : await preferredLanguage();
  const [status, days] = await Promise.all([
    getProgress(user.id, lang),
    db.select().from(activityDays).where(eq(activityDays.userId, user.id)).orderBy(desc(activityDays.day)),
  ]);
  const topics = track(lang);
  const ready = topics.filter(t => t.available);
  const count = ready.filter(t => status.done.includes(t.id)).length;
  const next = ready.find(t => !status.done.includes(t.id));
  const percent = ready.length ? Math.round((count / ready.length) * 100) : 0;
  const streak = streakFor(days.map(d => d.day), localDay(days[0]?.timeZone ?? "UTC"));
  const link = (path: string) => path + "?lang=" + lang;

  return <>
    <h1>Your progress<span>.</span></h1>
    <div className="tabs">
      {LANGS.map(l => <Link key={l} href={"/progress?lang=" + l} aria-current={l === lang ? "page" : undefined}>{l[0].toUpperCase() + l.slice(1)}</Link>)}
    </div>
    <div className="dash">
      <section>
        <div className="ring" style={{ background: `conic-gradient(var(--green) ${percent}%, #2a2a30 0)` }}>
          <b>{count}/{ready.length}</b>
        </div>
        {next ? <Link className="primary" href={link("/learn/" + next.id)}>Continue: {next.title}</Link> : <p>All ready topics are done.</p>}
        <h2 className="review">{streak.count} day streak</h2>
        <div className="week">{streak.week.map(d => <span key={d.date} title={d.date} className={d.active ? "on" : ""} />)}</div>
        <h2 className="review">Due for review</h2>
        {status.dueForReview.length
          ? status.dueForReview.map(id => <p key={id}><Link href={link("/learn/" + id)}>{topics.find(t => t.id === id)?.title ?? id}</Link></p>)
          : <p>No reviews due.</p>}
        <h2>Combined exercise</h2>
        <p>Shop bill calculator · {status.combined.verified} of {status.combined.needs} required topics verified</p>
        {status.combined.completed && <p className="success">✓ Shop bill completed</p>}
        {status.combined.unlocked
          ? <Link href={link("/practice/combined")}>{status.combined.completed ? "Practice again" : "Open the exercise"}</Link>
          : <p>Locked. Pass the “Fix it” task in four topics to unlock it.</p>}
      </section>
      <ol className="path">
        {topics.map(t => <li key={t.id} className={status.done.includes(t.id) ? "on" : ""}>
          {t.available ? <>
            <Link href={link("/learn/" + t.id)}>{t.title}</Link>
            <MarkButton key={lang + t.id} topic={t.id} lang={lang} initial={status.done.includes(t.id)} />
          </> : <span>{t.title} (coming soon)</span>}
        </li>)}
      </ol>
    </div>
  </>;
}
