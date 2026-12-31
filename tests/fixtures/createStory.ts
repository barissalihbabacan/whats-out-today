import { Topic } from "@/enums/Topic";
import type { FullStory } from "@/types/FullStory";

export function createStory(story: Partial<FullStory>): FullStory {
  const name = story.title ?? "story";

  return {
    slug: name,
    title: name,
    url: `https://example.com/${name}`,
    summary: "",
    excerpt: [],
    authors: "",
    source: "A",
    topic: Topic.World,
    publishedAt: "2026-12-30T04:00:00.000Z",
    ...story,
  };
}
