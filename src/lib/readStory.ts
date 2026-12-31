import { readAuthors } from "@/lib/readAuthors";
import { readDate } from "@/lib/readDate";
import { readExcerpt } from "@/lib/readExcerpt";
import { readLink } from "@/lib/readLink";
import { readText } from "@/lib/readText";
import { shorten } from "@/lib/shorten";
import { summaryLength } from "@/lib/summaryLength";
import { toParagraphs } from "@/lib/toParagraphs";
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

  const excerpt = feed.hasSummary ? readExcerpt(entry) : [];
  const description = feed.hasSummary
    ? toParagraphs(readText(entry.description) || readText(entry.summary)).join(" ")
    : "";

  return {
    slug: toSlug(title, url),
    title,
    url,
    summary: shorten(description || excerpt.join(" "), summaryLength),
    excerpt,
    authors: readAuthors(entry),
    license: feed.license,
    source: feed.source,
    topic: feed.topic,
    publishedAt,
  };
}
