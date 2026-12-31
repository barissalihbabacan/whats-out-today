import { topics } from "@/data/topics";
import { isLicense } from "@/lib/isLicense";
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
      story.authors,
    ].every((field) => typeof field === "string") &&
    Array.isArray(story.excerpt) &&
    story.excerpt.every((paragraph) => typeof paragraph === "string") &&
    (story.license === undefined || isLicense(story.license)) &&
    topics.some((topic) => topic.id === story.topic)
  );
}
