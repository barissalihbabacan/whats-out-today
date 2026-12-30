import { dayLength } from "@/lib/dayLength";
import { toTitleKey } from "@/lib/toTitleKey";
import type { FullStory } from "@/types/FullStory";

/**
 * Keeps eight days, newest first, so a reader in any time zone gets a full week.
 * An address that several feeds share stays with the feed listed first.
 */
export function pickWeek(stories: readonly FullStory[], now: number): readonly FullStory[] {
  const seen = new Set<string>();
  const isNew = (key: string) => {
    const wasSeen = seen.has(key);

    seen.add(key);

    return !wasSeen;
  };

  return stories
    .filter((story) => isNew(story.url))
    .filter((story) => {
      const age = now - Date.parse(story.publishedAt);

      return age >= 0 && age <= 8 * dayLength;
    })
    .toSorted((first, second) => second.publishedAt.localeCompare(first.publishedAt))
    .filter((story) => isNew(`${story.topic}:${toTitleKey(story.title)}`));
}
