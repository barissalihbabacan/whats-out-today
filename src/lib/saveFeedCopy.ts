import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { toFeedCopyPath } from "@/lib/toFeedCopyPath";
import type { FeedCopy } from "@/types/FeedCopy";

export async function saveFeedCopy(copy: FeedCopy): Promise<void> {
  const path = toFeedCopyPath(copy.url);

  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, JSON.stringify(copy));
}
