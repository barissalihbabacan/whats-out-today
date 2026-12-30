import { useMemo, useSyncExternalStore } from "react";
import { SavedIn } from "@/enums/SavedIn";
import { followedTopicsKey } from "@/lib/followedTopicsKey";
import { parseFollowedTopics } from "@/lib/parseFollowedTopics";
import { readSavedValue } from "@/lib/readSavedValue";
import { saveValue } from "@/lib/saveValue";
import { subscribeToSavedValues } from "@/lib/subscribeToSavedValues";
import type { FollowedTopics } from "@/types/FollowedTopics";

export function useFollowedTopics(): FollowedTopics {
  const saved = useSyncExternalStore(
    subscribeToSavedValues,
    () => readSavedValue(SavedIn.Browser, followedTopicsKey),
    () => "",
  );

  return useMemo(() => {
    const topics = parseFollowedTopics(saved);

    return {
      topics,
      toggle: (topic) => {
        const changed = topics.symmetricDifference(new Set([topic]));

        saveValue(SavedIn.Browser, followedTopicsKey, [...changed].join(","));
      },
    };
  }, [saved]);
}
