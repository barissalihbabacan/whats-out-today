import type { FeedCopy } from "@/types/FeedCopy";

/** Asks only for what changed since the saved copy; "304 Not Modified" renews that copy. */
export async function downloadFeed(url: string, saved?: FeedCopy): Promise<FeedCopy> {
  const headers = new Headers({ "User-Agent": "WhatsOutToday/0.1 (RSS reader)" });

  if (saved !== undefined && saved.etag !== "") {
    headers.set("If-None-Match", saved.etag);
  }

  if (saved !== undefined && saved.lastModified !== "") {
    headers.set("If-Modified-Since", saved.lastModified);
  }

  const response = await fetch(url, { headers, signal: AbortSignal.timeout(20_000) });
  const fetchedAt = new Date().toISOString();

  if (response.status === 304 && saved !== undefined) {
    return { ...saved, fetchedAt };
  }

  // Other "ok" answers, like 202, carry a waiting page instead of the feed.
  if (response.status !== 200) {
    throw new Error(`HTTP ${String(response.status)}`);
  }

  return {
    url,
    xml: await response.text(),
    fetchedAt,
    etag: response.headers.get("etag") ?? "",
    lastModified: response.headers.get("last-modified") ?? "",
  };
}
