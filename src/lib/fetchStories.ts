import { downloadFeed } from "@/lib/downloadFeed";
import { feedCopyLife } from "@/lib/feedCopyLife";
import { parseFeed } from "@/lib/parseFeed";
import { readFeedCopy } from "@/lib/readFeedCopy";
import { saveFeedCopy } from "@/lib/saveFeedCopy";
import type { Feed } from "@/types/Feed";
import type { FullStory } from "@/types/FullStory";

/**
 * Feeds may share one address. One that is down must not stop the edition: its last good copy
 * is used, or it is left out when there is none.
 */
export async function fetchStories(url: string, feeds: readonly Feed[]): Promise<readonly FullStory[]> {
  const saved = await readFeedCopy(url);
  const readStories = (xml: string) => feeds.flatMap((feed) => parseFeed(xml, feed));

  if (saved !== undefined && Date.now() - Date.parse(saved.fetchedAt) < feedCopyLife) {
    return readStories(saved.xml);
  }

  try {
    const copy = await downloadFeed(url, saved);
    const stories = readStories(copy.xml);

    if (stories.length === 0) {
      const start = copy.xml.slice(0, 120).replace(/\s+/g, " ");

      throw new Error(`no readable entries in ${String(copy.xml.length)} characters, "${start}"`);
    }

    await saveFeedCopy(copy);

    return stories;
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    const fallback = saved === undefined ? "left out" : `using the copy from ${saved.fetchedAt}`;

    console.error(`[feeds] ${url}: ${reason}, ${fallback}`);

    return saved === undefined ? [] : readStories(saved.xml);
  }
}
