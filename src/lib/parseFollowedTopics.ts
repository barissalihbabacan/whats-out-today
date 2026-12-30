import { topics } from "@/data/topics";
import type { Topic } from "@/enums/Topic";

export function parseFollowedTopics(saved: string): ReadonlySet<Topic> {
  const ids = new Set(saved.split(","));

  return new Set(topics.map((topic) => topic.id).filter((id) => ids.has(id)));
}
