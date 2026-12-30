import type { Topic } from "@/enums/Topic";
import { followedTopicsEvent } from "@/lib/followedTopicsEvent";
import { followedTopicsKey } from "@/lib/followedTopicsKey";

export function saveFollowedTopics(topics: ReadonlySet<Topic>): void {
  try {
    window.localStorage.setItem(followedTopicsKey, [...topics].join(","));
  } catch (error) {
    console.error("The browser refused to save the followed topics:", error);
  }

  window.dispatchEvent(new Event(followedTopicsEvent));
}
