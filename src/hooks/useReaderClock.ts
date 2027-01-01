import { useSyncExternalStore } from "react";
import { readDayAgo } from "@/lib/readDayAgo";
import { readTimeZone } from "@/lib/readTimeZone";
import { readToday } from "@/lib/readToday";
import { subscribeToMinutes } from "@/lib/subscribeToMinutes";
import { toDayAgo } from "@/lib/toDayAgo";
import type { ReaderClock } from "@/types/ReaderClock";

/** The static page is written in UTC; the browser then switches to the reader's own day. */
export function useReaderClock(builtAt: string): ReaderClock {
  const today = useSyncExternalStore(subscribeToMinutes, readToday, () => builtAt.slice(0, 10));
  const dayAgo = useSyncExternalStore(subscribeToMinutes, readDayAgo, () => toDayAgo(new Date(builtAt)));
  const timeZone = useSyncExternalStore(subscribeToMinutes, readTimeZone, () => "UTC");

  return { today, dayAgo, timeZone };
}
