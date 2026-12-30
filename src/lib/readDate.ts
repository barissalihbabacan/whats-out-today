import { readText } from "@/lib/readText";
import type { UnknownRecord } from "@/types/UnknownRecord";

export function readDate(entry: UnknownRecord): string {
  const text = [entry.pubDate, entry.published, entry["dc:date"], entry.updated]
    .map(readText)
    .find((value) => value !== "");
  const time = Date.parse(text ?? "");

  return Number.isNaN(time) ? "" : new Date(time).toISOString();
}
