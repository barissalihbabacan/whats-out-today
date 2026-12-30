import type { FullStory } from "@/types/FullStory";
import type { Story } from "@/types/Story";

/** Leaves the excerpt out, so lists stay light in the browser. */
export function toHeadline(story: FullStory): Story {
  return {
    slug: story.slug,
    title: story.title,
    url: story.url,
    summary: story.summary,
    source: story.source,
    topic: story.topic,
    publishedAt: story.publishedAt,
  };
}
