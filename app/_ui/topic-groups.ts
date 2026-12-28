import type { TrackTopic } from "@/lib/tracks";

// Filtering the catalog first keeps empty group headings out of search results.
export function topicGroups(topics: TrackTopic[]) {
  const groups = new Map<string, TrackTopic[]>();
  for (const topic of topics) {
    const items = groups.get(topic.group);
    if (items) items.push(topic);
    else groups.set(topic.group, [topic]);
  }
  return Array.from(groups);
}
