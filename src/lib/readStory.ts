import { readDate } from "@/lib/readDate";
import { readLink } from "@/lib/readLink";
import { readText } from "@/lib/readText";
import { shorten } from "@/lib/shorten";
import { summaryLength } from "@/lib/summaryLength";
import { toPlainText } from "@/lib/toPlainText";
import { toRecord } from "@/lib/toRecord";
import type { Feed } from "@/types/Feed";
import type { Story } from "@/types/Story";

/** Returns undefined when the entry lacks a title, an address or a date. */
export function readStory(value: unknown, feed: Feed): Story | undefined {
  const entry = toRecord(value);
  const title = toPlainText(readText(entry.title));
  const url = readLink(entry.link);
  const publishedAt = readDate(entry);

  if (title === "" || url === "" || publishedAt === "") {
    return undefined;
  }

  const summary = toPlainText(
    readText(entry.description) || readText(entry.summary) || readText(entry.content),
  );

  return {
    id: `${feed.topic}:${url}`,
    title,
    url,
    summary: feed.hasSummary ? shorten(summary, summaryLength) : "",
    source: feed.source,
    topic: feed.topic,
    publishedAt,
  };
}
