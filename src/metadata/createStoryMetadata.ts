import type { Metadata } from "next";
import { findStory } from "@/lib/findStory";
import { toStoryPath } from "@/lib/toStoryPath";
import { createShareMetadata } from "@/metadata/createShareMetadata";
import type { StoryRouteProps } from "@/types/StoryRouteProps";

/**
 * Story pages can be shared but stay out of search engines: the text belongs to the publisher,
 * and the page is gone after a week.
 */
export async function createStoryMetadata({ params }: StoryRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const found = await findStory(slug);

  if (found === undefined) {
    return {};
  }

  const { title, source, summary } = found.story;
  const description = summary === "" ? `From ${source}, in What's Out Today.` : summary;

  return {
    ...createShareMetadata({ title, description, path: toStoryPath(slug) }),
    title,
    description,
    robots: { index: false, follow: true },
  };
}
