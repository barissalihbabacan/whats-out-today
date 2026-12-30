import { dayLength } from "@/lib/dayLength";
import { toTitleKey } from "@/lib/toTitleKey";
import type { Story } from "@/types/Story";

/** Keeps eight days, newest first, so a reader in any time zone gets a full week. */
export function pickWeek(stories: readonly Story[], now: number): readonly Story[] {
  const seen = new Set<string>();

  return stories
    .filter((story) => {
      const age = now - Date.parse(story.publishedAt);

      return age >= 0 && age <= 8 * dayLength;
    })
    .toSorted((first, second) => second.publishedAt.localeCompare(first.publishedAt))
    .filter((story) => {
      const key = `${story.topic}:${toTitleKey(story.title)}`;
      const isNew = !seen.has(key);

      seen.add(key);

      return isNew;
    });
}
