import { followedTopicsEvent } from "@/lib/followedTopicsEvent";

/** The storage event covers other tabs; our own event covers this one. */
export function subscribeToFollowedTopics(onChange: () => void): () => void {
  window.addEventListener("storage", onChange);
  window.addEventListener(followedTopicsEvent, onChange);

  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(followedTopicsEvent, onChange);
  };
}
