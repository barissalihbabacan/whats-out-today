import { toList } from "@/lib/toList";
import { toRecord } from "@/lib/toRecord";

/** Finds the entries of an RSS 2.0, RSS 1.0 or Atom document. */
export function readEntries(document: unknown): readonly unknown[] {
  const root = toRecord(document);
  const channel = toRecord(toRecord(root.rss).channel);

  return [
    ...toList(channel.item),
    ...toList(toRecord(root["rdf:RDF"]).item),
    ...toList(toRecord(root.feed).entry),
  ];
}
