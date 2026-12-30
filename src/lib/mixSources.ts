import { feeds } from "@/data/feeds";
import type { Story } from "@/types/Story";

/** Takes one story from each source in turn, so a busy source cannot fill a column. */
export function mixSources(stories: readonly Story[]): readonly Story[] {
  const order = feeds.map((feed) => feed.source);
  const sources = [...Map.groupBy(stories, (story) => story.source).entries()]
    .toSorted(([first], [second]) => order.indexOf(first) - order.indexOf(second))
    .map(([, sourceStories]) => sourceStories);
  const longest = Math.max(0, ...sources.map((source) => source.length));

  return Array.from({ length: longest }, (_, index) => sources.map((source) => source[index]))
    .flat()
    .filter((story) => story !== undefined);
}
