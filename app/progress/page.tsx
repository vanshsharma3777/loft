import { cached } from "@/lib/read-cache";
import Loader from "../_ui/components/Loader";
import { Suspense } from "react";
import { desc, eq } from "drizzle-orm";
import Link from "next/link";
import { db } from "@/lib/db";
import { activityDays } from "@/lib/schema";
import { currentUser } from "@/lib/identity";
import { progressView } from "@/lib/store";
import { track } from "@/lib/tracks";
import { localDay, streakFor } from "@/lib/activity";
import { preferredLanguage } from "@/lib/preference";
import { LANGS, type Lang } from "@/lib/content";
import { SignIn } from "../_ui/account";
import { topicGroups } from "../_ui/topic-groups";
import MarkButton from "../_ui/mark";
import styles from "./progress.module.css";

type Props = { searchParams: Promise<{ lang?: string }> };

export default function Page(props: Props) {
  return <Suspense fallback={<Loader size="page" label="Loading your progress…" />}><Dashboard {...props} /></Suspense>;
}

async function Dashboard({ searchParams }: Props) {
  const user = await currentUser();
  const query = (await searchParams).lang;
  const lang = LANGS.includes(query as Lang) ? (query as Lang) : await preferredLanguage();
  const topics = track(lang);
  if (!user) return <div className={styles.page}>
    <h1>Your progress</h1>
    <p>Sign in to see your progress.</p>
    <SignIn />
    <TopicPath lang={lang} topics={topics} />
  </div>;
  const [status, days] = await Promise.all([
    progressView(user.id, lang),
    cached(user.id, "activity", async () => db.select({ day: activityDays.day, timeZone: activityDays.timeZone })
      .from(activityDays).where(eq(activityDays.userId, user.id)).orderBy(desc(activityDays.day))),
  ]);
  const ready = topics.filter(t => t.available);
  const verified = new Set(status.verifiedTopics);
  const done = ready.filter(t => status.done.includes(t.id));
  const next = ready.find(t => !status.done.includes(t.id));
  const share = (n: number) => (ready.length ? (n / ready.length) * 100 : 0);
  const zone = days[0]?.timeZone ?? "UTC";
  const today = localDay(zone);
  const active = new Set(days.map(d => d.day));
  const streak = streakFor(days.map(d => d.day), today);
  const calendar = Array.from({ length: 84 }, (_, i) => new Date(Date.parse(today) - (83 - i) * 86_400_000).toISOString().slice(0, 10));
  let best = 0, current = 0, previous = 0;
  for (const day of [...active].sort()) {
    const time = Date.parse(day);
    current = time - previous === 86_400_000 ? current + 1 : 1;
    best = Math.max(best, current);
    previous = time;
  }
  const passed = verified.size;
  const goal = status.levels.find(l => !l.completed);
  const title = (id: string) => topics.find(t => t.id === id)?.title ?? id;
  const link = (path: string) => path + (path.includes("?") ? "&" : "?") + "lang=" + lang;
  const nextLine = !goal ? "All three levels are complete."
    : goal.unlocked ? `Level ${goal.n} is open. Finish it to move on.`
    : passed < goal.passes ? `${passed} Fix it passed. Solve ${goal.passes - passed} more to unlock Level ${goal.n}.`
    : goal.blockedByLevel ? `Finish Level ${goal.n - 1} to unlock Level ${goal.n}.`
    : `Pass ${goal.missing.map(title).join(" and ")} to unlock Level ${goal.n}.`;

  return <div className={styles.page}>
    <h1>Your progress<span>.</span></h1>
    <div className="tabs">
      {LANGS.map(l => <Link key={l} href={"/progress?lang=" + l} aria-current={l === lang ? "page" : undefined}>{l[0].toUpperCase() + l.slice(1)}</Link>)}
    </div>

    <section className={styles.hero}>
      <div className={styles.ring}>
        <svg viewBox="0 0 120 120" role="img" aria-label={`${done.length} of ${ready.length} topics done`}>
          <defs><linearGradient id="arc"><stop stopColor="#00D5F5" /><stop offset="1" stopColor="#8B7CFF" /></linearGradient></defs>
          <circle cx="60" cy="60" r="50" />
          {done.length > 0 && <circle className={styles.arc} cx="60" cy="60" r="50" pathLength="100" strokeDasharray={`${share(done.length)} 100`} />}
        </svg>
        <div><b>{Math.round(share(done.length))}%</b><small>{done.length} of {ready.length}</small></div>
      </div>
      <div>
        <p>{passed} verified · {done.length - passed} marked done · {ready.length - done.length} remaining</p>
        {next ? <Link className={styles.button} href={link("/learn/" + next.id)}>Continue: {next.title} →</Link> : <p>All ready topics are done.</p>}
      </div>
    </section>

    <section className={styles.glass}>
      <h2>Exercise levels</h2>
      <p>{nextLine}</p>
      <div className={styles.bar} role="img" aria-label={`${passed} of 8 passes`}>
        {Array.from({ length: 8 }, (_, i) => <span key={i} data-on={i < passed} data-mark={[2, 4, 7].includes(i)} />)}
      </div>
      <div className={styles.grid}>
        {status.levels.map(l => <article key={l.n} className={styles.card} data-state={l.completed ? "done" : l.unlocked ? "open" : "locked"}>
          <small>Level {l.n} · {l.completed ? "✓ Completed" : l.unlocked ? "Open" : "🔒 Locked"}</small>
          <h3>{l.title}</h3>
          <p>{l.passes} passes, including {l.needs.map(title).join(", ")}.</p>
          {l.unlocked && <Link className={styles.button} href={link("/practice/combined?level=" + l.n)}>{l.completed ? "Practice again" : "Open exercise"}</Link>}
        </article>)}
      </div>
    </section>

    <section className={styles.glass}>
      <h2 className="completed">Completed topics</h2>
      {!done.length && <p>Nothing here yet. Your first finished topic will appear in this space.</p>}
      <div className={styles.grid}>
        {done.map(t => <article key={t.id} className={styles.card} data-state="done">
          <small>✓ {verified.has(t.id) ? "Verified" : "Marked done"}</small>
          <h3>{t.title}</h3>
          <Link href={link("/learn/" + t.id)}>Review →</Link>
        </article>)}
      </div>
    </section>

    {/*<section className={styles.glass}>
      <h2 className="review">{streak.count} day streak</h2>
      <p>Best: {best} days. Last 12 weeks:</p>
      <div className={styles.scroll}>
        <div className={styles.heat}>
          {calendar.map(day => <span key={day} role="img" aria-label={day + (active.has(day) ? ": active" : ": no activity")} title={day} data-on={active.has(day)} data-today={day === today} />)}
        </div>
      </div>
    </section>*/}
{/*
    <section className={styles.glass}>
      <h2>Due for review</h2>
      {status.dueForReview.length
        ? status.dueForReview.map(id => <p key={id}><Link href={link("/learn/" + id)}>{title(id)}</Link></p>)
        : <p>No reviews due.</p>}
    </section>*/}

    <TopicPath lang={lang} topics={topics} done={status.done} />
  </div>;
}

function TopicPath({ lang, topics, done }: { lang: Lang; topics: ReturnType<typeof track>; done?: string[] }) {
  return <section className={styles.glass}>
    <h2>Topic path</h2>
    {topicGroups(topics).map(([group, items]) => (
      <section key={group} className="topicGroup">
        <h3>{group}</h3>
        <ol className="path">
          {items.map(t => <li key={t.id} className={done?.includes(t.id) ? "on" : ""}>
            {t.available ? <>
              <Link href={"/learn/" + t.id + "?lang=" + lang}>{t.title}</Link>
              {done && <MarkButton key={lang + t.id} topic={t.id} lang={lang} initial={done.includes(t.id)} />}
            </> : <span>{t.title} (planned)</span>}
          </li>)}
        </ol>
      </section>
    ))}
  </section>;
}
