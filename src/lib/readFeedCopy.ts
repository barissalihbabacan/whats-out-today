import { readFile } from "node:fs/promises";
import { readText } from "@/lib/readText";
import { toFeedCopyPath } from "@/lib/toFeedCopyPath";
import { toRecord } from "@/lib/toRecord";
import type { FeedCopy } from "@/types/FeedCopy";

/** Returns undefined when there is no copy yet or it can't be read. */
export async function readFeedCopy(url: string): Promise<FeedCopy | undefined> {
  try {
    const parsed: unknown = JSON.parse(await readFile(toFeedCopyPath(url), "utf8"));
    const saved = toRecord(parsed);
    const copy = {
      url,
      xml: readText(saved.xml),
      fetchedAt: readText(saved.fetchedAt),
      etag: readText(saved.etag),
      lastModified: readText(saved.lastModified),
    };

    return copy.xml === "" ? undefined : copy;
  } catch {
    return undefined;
  }
}
