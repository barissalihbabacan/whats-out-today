import { mixSources } from "@/lib/mixSources";
import type { PageLayout } from "@/types/PageLayout";
import type { Story } from "@/types/Story";
import type { TopicInfo } from "@/types/TopicInfo";

/** The first three topics that have stories give the top of the page; the rest go to columns. */
export function layOutPage(
  stories: readonly Story[],
  topics: readonly TopicInfo[],
): PageLayout {
  const sections = topics.map((topic) => ({
    topic,
    stories: mixSources(stories.filter((story) => story.topic === topic.id)),
  }));
  const [lead, ...seconds] = sections
    .map((section) => section.stories[0])
    .filter((story) => story !== undefined)
    .slice(0, 3);
  const top = new Set([lead, ...seconds]);

  return {
    lead,
    seconds,
    sections: sections
      .map((section) => ({
        ...section,
        stories: section.stories.filter((story) => !top.has(story)),
      }))
      .filter((section) => section.stories.length > 0),
    quietTopics: sections
      .filter((section) => section.stories.length === 0)
      .map((section) => section.topic),
  };
}
