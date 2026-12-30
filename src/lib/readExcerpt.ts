import { cutParagraphs } from "@/lib/cutParagraphs";
import { excerptLength } from "@/lib/excerptLength";
import { readText } from "@/lib/readText";
import { shortTextLength } from "@/lib/shortTextLength";
import { toParagraphs } from "@/lib/toParagraphs";
import type { UnknownRecord } from "@/types/UnknownRecord";

/**
 * Feeds put their text in different fields; the fullest one wins, the earlier one on a tie.
 * Of a long text at most half is shown, so a full article is never copied.
 */
export function readExcerpt(entry: UnknownRecord): readonly string[] {
  const [fullest = []] = [entry.description, entry.summary, entry["content:encoded"], entry.content]
    .map((field) => toParagraphs(readText(field)))
    .toSorted((first, second) => second.join("").length - first.join("").length);

  const half = fullest.join(" ").length / 2;

  return cutParagraphs(fullest, Math.min(excerptLength, Math.max(shortTextLength, half)));
}
