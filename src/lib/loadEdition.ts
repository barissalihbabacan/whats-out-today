import { feeds } from "@/data/feeds";
import { fetchStories } from "@/lib/fetchStories";
import { pickWeek } from "@/lib/pickWeek";
import type { Edition } from "@/types/Edition";

export async function loadEdition(): Promise<Edition> {
  const now = new Date();
  const feedsByUrl = Map.groupBy(feeds, (feed) => feed.url);
  const fetched = await Promise.all(
    [...feedsByUrl].map(([url, sharedFeeds]) => fetchStories(url, sharedFeeds)),
  );
  const stories = pickWeek(fetched.flat(), now.getTime());

  if (stories.length === 0) {
    throw new Error("No feed returned a story, so there is no edition to publish.");
  }

  return { builtAt: now.toISOString(), stories };
}
