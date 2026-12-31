import { XMLParser } from "fast-xml-parser";
import { readEntries } from "@/lib/readEntries";
import { readStory } from "@/lib/readStory";
import type { Feed } from "@/types/Feed";
import type { FullStory } from "@/types/FullStory";

export function parseFeed(xml: string, feed: Feed): readonly FullStory[] {
  const parser = new XMLParser({
    ignoreAttributes: false,
    attributeNamePrefix: "@",
    parseTagValue: false,
    processEntities: false,
  });
  const document: unknown = parser.parse(xml);

  return readEntries(document)
    .map((entry) => readStory(entry, feed))
    .filter((story) => story !== undefined)
    .filter((story) => story.url.includes(feed.section ?? ""))
    .filter((story) => feed.leaveOut === undefined || !story.title.startsWith(feed.leaveOut));
}
