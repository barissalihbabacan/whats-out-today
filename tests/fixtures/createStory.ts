import { Topic } from "@/enums/Topic";
import type { Story } from "@/types/Story";

export function createStory(story: Partial<Story>): Story {
  return {
    id: story.title ?? "story",
    title: "story",
    url: "https://example.com/story",
    summary: "",
    source: "A",
    topic: Topic.World,
    publishedAt: "2026-12-30T04:00:00.000Z",
    ...story,
  };
}
