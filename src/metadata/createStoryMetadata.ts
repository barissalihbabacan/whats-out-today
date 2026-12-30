import type { Metadata } from "next";
import { findStory } from "@/lib/findStory";
import type { StoryRouteProps } from "@/types/StoryRouteProps";

/** Search engines are sent to the publisher's page, which owns the story. */
export async function createStoryMetadata({ params }: StoryRouteProps): Promise<Metadata> {
  const found = await findStory((await params).slug);

  return found === undefined
    ? {}
    : {
        title: `${found.story.title} | What's Out Today`,
        description: found.story.summary,
        alternates: { canonical: found.story.url },
      };
}
