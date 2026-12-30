import { excerptLength } from "@/lib/excerptLength";
import { readDate } from "@/lib/readDate";
import { readLink } from "@/lib/readLink";
import { readText } from "@/lib/readText";
import { shorten } from "@/lib/shorten";
import { summaryLength } from "@/lib/summaryLength";
import { toPlainText } from "@/lib/toPlainText";
import { toRecord } from "@/lib/toRecord";
import { toSlug } from "@/lib/toSlug";
import type { Feed } from "@/types/Feed";
import type { FullStory } from "@/types/FullStory";

/** Returns undefined when the entry lacks a title, an address or a date. */
export function readStory(value: unknown, feed: Feed): FullStory | undefined {
  const entry = toRecord(value);
  const title = toPlainText(readText(entry.title));
  const url = readLink(entry.link);
  const publishedAt = readDate(entry);

  if (title === "" || url === "" || publishedAt === "") {
    return undefined;
  }

  const text = feed.hasSummary
    ? toPlainText(
        readText(entry.description) || readText(entry.summary) || readText(entry.content),
      )
    : "";

  return {
    slug: toSlug(title, url),
    title,
    url,
    summary: shorten(text, summaryLength),
    excerpt: shorten(text, excerptLength),
    source: feed.source,
    topic: feed.topic,
    publishedAt,
  };
}
