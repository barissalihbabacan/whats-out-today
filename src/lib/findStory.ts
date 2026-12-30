import { topics } from "@/data/topics";
import { mixSources } from "@/lib/mixSources";
import { readEdition } from "@/lib/readEdition";
import { relatedLength } from "@/lib/relatedLength";
import { toHeadline } from "@/lib/toHeadline";
import type { StoryPageProps } from "@/types/StoryPageProps";

export async function findStory(slug: string): Promise<StoryPageProps | undefined> {
  const { builtAt, stories } = await readEdition();
  const story = stories.find((item) => item.slug === slug);
  const topic = topics.find((item) => item.id === story?.topic);

  if (story === undefined || topic === undefined) {
    return undefined;
  }

  const others = stories.filter((item) => item.topic === story.topic && item !== story);

  return {
    builtAt,
    story,
    topic,
    related: mixSources(others.map(toHeadline)).slice(0, relatedLength),
  };
}
