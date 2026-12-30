"use client";
import { useCallback, useState } from "react";
import { api, names, type Lang } from "./api";
import { Load, Jump, useLang } from "./common";
import { authClient } from "./account";
import { topicGroups } from "./topic-groups";
import TopicCard from "./components/TopicCard";
import MarkButton from "./mark";
import { useMisses } from "./misses";

function Retries({topics, user, lang}: {topics: Topics; user?: string; lang: Lang}) {
  const { lines } = useMisses(user, lang, topics.map(topic => topic.id));
  if (!lines.some(line => line !== null)) return null;
  return <section className="my-6 grid gap-3 rounded-2xl border border-edge p-5">
    <h2>Retry predictions</h2>
    {topics.map((topic, i) => lines[i] !== null &&
      <Jump key={topic.id} to={"/learn/" + topic.id + "#predict"}>{topic.title} · Line {lines[i] + 1} →</Jump>)}
  </section>;
}

const rustDescriptions: Record<string, string> = {
  "variables": "Two tickets cost 40 each. What is the bill?",
  "strings": "How can a librarian add a shelf code to a book title?",
  "conditions": "Delivery is free from 50 up. Does an order of exactly 50 qualify?",
  "match": "A website returns code 404. How can you show a useful message?",
  "loops": "A stall sells one bun on Monday, two on Tuesday and three on Wednesday. How many sold?",
  "functions": "Two groups bring 10 and 20 books. How can the library reuse one addition step?",
  "recursion": "Four runners line up. How many different orders can they choose?",
  "ownership": "Who holds the locker key after a handoff?",
  "borrowing": "A chat app edits a greeting. Can a preview read it while the app keeps it?",
  "slices": "A teacher wants just the two middle marks from four tests. Can you read them without copying the list?",
  "lists-and-dictionaries": "A teacher edits a class list and corrects a mark. How can scores stay tied to names?",
  "structs": "A member changes email address. How can a club update one detail without losing the rest?",
  "enums": "A crossing has a red or green light. Which instruction should the sign show?",
  "option-and-result": "A shop reads a price from a form. Can it tell a missing price from text that is not a number?",
  "traits": "A game needs each animal to make its own sound. How can it ask every animal to speak?",
  "generics": "A scorekeeper needs the first value from several different kinds of lists. Can one function do that?",
  "lifetimes": "A fruit sign shows the longer of two names. Can it point to that text without copying it?",
  "closures": "How can a shop remember a delivery fee when pricing several orders?",
  "iterators": "A game doubles each score before adding them. Can you do this without saving a second list?",
  "modules": "A café separates kitchen code from billing. How can the front desk request a dish?",
  "smart-pointers": "Two shelves share one catalogue. How can they keep the same text without making a copy?",
  "threads": "A kitchen asks a worker to add two orders. How does the main task get the count back?"
};

type Topics = Awaited<ReturnType<typeof api.track>>;
export default function Catalog({ compact = false, tracks }: {
  compact?: boolean;
  tracks?: Record<Lang, Topics>;
}) {
  const [query, search] = useState("");
  const [level, setLevel] = useState("");
  const lang = useLang();
  const { data, isPending } = authClient.useSession();
  const userId = data?.user.id;
  const initial = tracks?.[lang];
  const [revision, refresh] = useState(0);
  const load = useCallback(() => Promise.all([
    initial ?? api.track(lang),
    userId ? api.progress(lang).then(p => p.done) : Promise.resolve([] as string[]),
  ]), [lang, userId, initial]);

  function renderTopics(topics: Topics, done: string[], loaded: boolean) {
    const ready = topics.filter(t => t.available);
    const count = ready.filter(t => done.includes(t.id)).length;
    const shown = topics.filter(t =>
      t.title.toLowerCase().includes(query.trim().toLowerCase()) &&
      (!level || info[t.id]?.[0] === level));
    return (
      <>
        {userId && loaded && <p>{count} of {ready.length} done <progress value={count} max={ready.length} /></p>}
        {!compact && (
          <div className="filters flex flex-wrap items-center gap-[12px] compact:gap-[6px]">
            <input className="m-0! min-w-[220px]! flex-1 rounded-[14px]! [border:1px_solid_var(--search-edge)]! [background:var(--search-fill)]! px-[18px]! py-[12px]! text-(--search-text)! shadow-(--search-shadow) [backdrop-filter:blur(18px)_saturate(180%)] [transition:border-color_.2s,box-shadow_.2s]! compact:basis-full light:placeholder:text-muted [&:is(:hover,:focus-visible)]:border-(--search-hover-edge)! [&:is(:hover,:focus-visible)]:shadow-(--search-hover-shadow)" type="search" aria-label="Search topics" placeholder="Search topics…" value={query} onChange={e => search(e.target.value)} />
            <select className="compact:flex-1" aria-label="Level" value={level} onChange={e => setLevel(e.target.value)}>
              <option value="">All levels</option>
              <option>Beginner</option>
              <option>Intermediate</option>
            </select>
          </div>
        )}
        {!compact && !isPending && <Retries topics={ready} user={userId} lang={lang}/>}
        {!shown.length && <p role="status">No topics match. Try another search.</p>}
        {topicGroups(shown).map(([group, items]) => (
          <section className="catalogGroup my-[32px] [.catalogGroup+&]:mt-[clamp(44px,4vw,60px)]" key={group}>
            <h2 className="mb-[16px]! flex items-center gap-[16px] after:h-px after:flex-1 after:bg-edge">{group}</h2>
            <div className="my-[22px] grid grid-cols-3 items-stretch gap-[24px] [@media(max-width:940px)]:grid-cols-2 compact:grid-cols-[100%]!">
              {items.map(t => {
                const meta = info[t.id];
                return (
                  <TopicCard key={t.id}>
                    {t.available ? (
                      <>
                        <Jump className="topic" to={"/learn/" + t.id}>
                          <div className="meter"><b className="level">{meta?.[0]}</b></div>
                          <h3>{t.title}</h3>
                          <p>{lang === "python" && t.id === "polymorphism"
                            ? "Let one checkout function calculate delivery fees for different orders."
                            : lang === "rust" ? rustDescriptions[t.id] : meta?.[2]}</p>
                          <div className="meter mt-[24px] [border-top:1px_solid_var(--edge)] pt-[16px] text-(--glass-text)!">Open lesson <b>→</b></div>
                        </Jump>
                        {loaded && <MarkButton topic={t.id} lang={lang} initial={done.includes(t.id)} onSaved={() => refresh(n => n + 1)} />}
                      </>
                    ) : (
                      <div className="topic opacity-55 [&_small]:mt-[8px] [&_small]:text-muted!"><h3>{t.title}</h3><small>Planned</small></div>
                    )}
                  </TopicCard>
                );
              })}
            </div>
          </section>
        ))}
      </>
    );
  }
  return (
    <>
      <small>loft / {names[lang]}</small>
      {compact ? <h2>Explore topics</h2> : <h1>Choose a topic<span>.</span></h1>}
      {initial && !userId ? renderTopics(initial, [], true) : (
        <Load key={lang + userId} revision={revision} load={load} fallback={initial && renderTopics(initial, [], false)}>
          {([topics, done]) => renderTopics(topics, done, true)}
        </Load>
      )}
    </>
  );
}
// Editorial estimates for reading the example and completing the exercises.
export const info: Record<string, [string, number, string]> = {
  strings: ["Beginner", 8, "Join a first name and a last name on a school badge."],
  arrays: ["Beginner", 10, "Read the last temperature kept by a weather station."],
  enums: ["Intermediate", 12, "Show the current stage of a drink order."],
  records: ["Intermediate", 12, "Read a row and seat number from a concert ticket."],
  generics: ["Intermediate", 15, "Use one box design for notes and locker numbers."],
  lambdas: ["Intermediate", 15, "Apply a gift wrapping fee to a price."],
  streams: ["Intermediate", 15, "Count runners who finished in under a minute."],
  "constructors": ["Intermediate", 15, "Give each new train ticket a seat number."],
  "encapsulation": ["Intermediate", 15, "Keep a vending machine from selling more cans than it has."],
  "static": ["Intermediate", 15, "Count how many tickets a desk has issued."],
  "method-overloading": ["Intermediate", 15, "Calculate the area of a square or a rectangle with one method name."],
  "inheritance": ["Intermediate", 15, "Give a delivery van the same mileage counter as other vehicles."],
  "method-overriding": ["Intermediate", 15, "Change the sound of a doorbell without changing the button."],
  "polymorphism": ["Intermediate", 15, "Let one checkout method calculate delivery fees for different orders."],
  "abstraction": ["Intermediate", 15, "Print a shipping label while letting each parcel choose its postage."],
  "interfaces": ["Intermediate", 15, "Let a bakery send a pickup notice through a phone."],
  "exceptions": ["Intermediate", 15, "Keep a ticket machine running when someone types a word."],
  "threads": ["Intermediate", 15, "Wait for a photo to finish saving before showing a confirmation."],
  "tuples-and-sets": ["Beginner", 10, "Count different guests even when passes are scanned twice."],
  files: ["Beginner", 10, "Write a pickup code and read it back."],
  comprehensions: ["Intermediate", 10, "Build a new price list and skip refunds."],
  closures: ["Intermediate", 15, "Remember a delivery fee for later orders."],
  "context-managers": ["Intermediate", 15, "Close an order slip automatically after reading it."],
  async: ["Intermediate", 15, "Wait for an order update while other jobs can run."],
  "pointers": ["Intermediate", 15, "A desk sells one of three tickets. How can a function change the count at the desk?"],
  "methods": ["Intermediate", 15, "A gift card holds five credits. How can it reject a purchase of seven?"],
  "embedding": ["Intermediate", 15, "A courier van needs a distance counter. How can it reuse an existing meter?"],
  "errors": ["Intermediate", 15, "A ticket machine gets the word two instead of digits. How can it explain the problem?"],
  "defer": ["Intermediate", 15, "A shop needs to lock up even if it closes early. Where can you put the reminder?"],
  "panic-and-recover": ["Intermediate", 15, "One broken print job stops halfway. How can the printer report it and let the desk continue?"],
  "mutex-and-waitgroup": ["Intermediate", 15, "Two gates count visitors at once. How can both entries reach the same total?"],
  "select": ["Intermediate", 15, "A desk checks a pickup queue and a delivery queue. Which message can it read now?"],
  "context": ["Intermediate", 15, "A customer cancels a search. How can a worker know to stop?"],
  "packages": ["Intermediate", 15, "A shop receives a product code with spaces and mixed case. How can it reuse existing text tools?"],
  "testing": ["Intermediate", 15, "Delivery should be free from 50 up. How can a shop catch a mistake at exactly 50?"],
  modules: ["Beginner", 15, "Work out how many boxes will hold a shipment."],
  generators: ["Intermediate", 15, "Hand out numbered tokens one at a time."],
  decorators: ["Intermediate", 15, "Add a label to a receipt without changing its calculation."],
  functions: ["Beginner", 15, "Write a calculation once and call it with different numbers."],
  "lists-and-dictionaries": ["Beginner", 15, "Keep students in order and look up scores by name."],
  match: ["Intermediate", 15, "Choose a response for each web status code."],
  switch: ["Beginner", 10, "Turn a day number into a weekday."],
  "structs-and-interfaces": ["Intermediate", 20, "Send email and text messages through one Go interface."],
  "ownership": ["Intermediate", 15, rustDescriptions["ownership"]],
  "slices": ["Intermediate", 15, rustDescriptions["slices"]],
  "structs": ["Intermediate", 15, rustDescriptions["structs"]],
  "option-and-result": ["Intermediate", 15, rustDescriptions["option-and-result"]],
  "traits": ["Intermediate", 15, rustDescriptions["traits"]],
  "lifetimes": ["Intermediate", 15, rustDescriptions["lifetimes"]],
  "iterators": ["Intermediate", 15, rustDescriptions["iterators"]],
  "smart-pointers": ["Intermediate", 15, rustDescriptions["smart-pointers"]],
  references: ["Intermediate", 12, "Let a function add bonus marks to the real score."],
  memory: ["Intermediate", 15, "Make exactly as many boxes as a class needs, then give them back."],
  sets: ["Beginner", 10, "Count different guests even when passes are scanned twice."],
  algorithms: ["Intermediate", 15, "Sort, search and total race times with ready-made tools."],
  templates: ["Intermediate", 15, "Use one comparison for both scores and names."],
  recursion: [
    "Intermediate",
    15,
    "Open folders inside folders by repeating the same steps.",
  ],
  conditions: ["Beginner", 8, "Decide whether an order gets free delivery."],
  variables: ["Beginner", 5, "Give a price a name and work out the total."],
  loops: ["Beginner", 10, "Add up daily sales by repeating a step."],
  concurrency: [
    "Intermediate",
    15,
    "Start another job and wait for it to finish.",
  ],
  borrowing: [
    "Intermediate",
    15,
    "Let code read a piece of text while keeping it safe to change.",
  ],
  oop: ["Intermediate", 15, "Keep a bank balance and its rules together."],
};
