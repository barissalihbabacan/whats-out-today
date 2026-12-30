import { shorten } from "@/lib/shorten";

/** Keeps whole paragraphs up to the limit and shortens the one that crosses it. */
export function cutParagraphs(paragraphs: readonly string[], limit: number): readonly string[] {
  const kept: string[] = [];
  let left = limit;

  for (const paragraph of paragraphs) {
    if (left < 80) {
      break;
    }

    kept.push(shorten(paragraph, left));
    left -= paragraph.length;
  }

  return kept;
}
