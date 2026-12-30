import { useSyncExternalStore } from "react";
import { readTimeZone } from "@/lib/readTimeZone";
import { readToday } from "@/lib/readToday";
import { subscribeToMinutes } from "@/lib/subscribeToMinutes";
import type { ReaderClock } from "@/types/ReaderClock";

/** The static page is written in UTC; the browser then switches to the reader's own day. */
export function useReaderClock(builtAt: string): ReaderClock {
  const today = useSyncExternalStore(subscribeToMinutes, readToday, () => builtAt.slice(0, 10));
  const timeZone = useSyncExternalStore(subscribeToMinutes, readTimeZone, () => "UTC");

  return { today, timeZone };
}
