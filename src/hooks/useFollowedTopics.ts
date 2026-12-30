import { useMemo, useSyncExternalStore } from "react";
import { parseFollowedTopics } from "@/lib/parseFollowedTopics";
import { readFollowedTopics } from "@/lib/readFollowedTopics";
import { saveFollowedTopics } from "@/lib/saveFollowedTopics";
import { subscribeToFollowedTopics } from "@/lib/subscribeToFollowedTopics";
import type { FollowedTopics } from "@/types/FollowedTopics";

export function useFollowedTopics(): FollowedTopics {
  const saved = useSyncExternalStore(subscribeToFollowedTopics, readFollowedTopics, () => "");

  return useMemo(() => {
    const topics = parseFollowedTopics(saved);

    return {
      topics,
      toggle: (topic) => {
        saveFollowedTopics(
          topics.has(topic) ? topics.difference(new Set([topic])) : topics.union(new Set([topic])),
        );
      },
    };
  }, [saved]);
}
