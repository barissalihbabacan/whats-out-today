import { followedTopicsKey } from "@/lib/followedTopicsKey";

export function readFollowedTopics(): string {
  try {
    return window.localStorage.getItem(followedTopicsKey) ?? "";
  } catch {
    return "";
  }
}
