import { parseFeed } from "@/lib/parseFeed";
import type { Feed } from "@/types/Feed";
import type { FullStory } from "@/types/FullStory";

/** Feeds may share one address. One that is down must not stop the edition, so it is only logged. */
export async function fetchStories(url: string, feeds: readonly Feed[]): Promise<readonly FullStory[]> {
  try {
    const response = await fetch(url, {
      headers: { "User-Agent": "WhatsOutToday/0.1 (RSS reader)" },
      signal: AbortSignal.timeout(20_000),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${String(response.status)}`);
    }

    const xml = await response.text();
    const stories = feeds.flatMap((feed) => parseFeed(xml, feed));

    if (stories.length === 0) {
      throw new Error("no readable entries");
    }

    return stories;
  } catch (error) {
    console.error(`[feeds] ${url}:`, error instanceof Error ? error.message : error);

    return [];
  }
}
