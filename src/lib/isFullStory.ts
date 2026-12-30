import { topics } from "@/data/topics";
import { toRecord } from "@/lib/toRecord";
import type { FullStory } from "@/types/FullStory";

export function isFullStory(value: unknown): value is FullStory {
  const story = toRecord(value);

  return (
    [
      story.slug,
      story.title,
      story.url,
      story.summary,
      story.source,
      story.publishedAt,
    ].every((field) => typeof field === "string") &&
    Array.isArray(story.excerpt) &&
    story.excerpt.every((paragraph) => typeof paragraph === "string") &&
    topics.some((topic) => topic.id === story.topic)
  );
}
