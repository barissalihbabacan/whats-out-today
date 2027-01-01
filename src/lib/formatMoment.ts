import type { ReaderClock } from "@/types/ReaderClock";

/** Stories of the last 24 hours show the hour, older ones the day. */
export function formatMoment(isoDate: string, clock: ReaderClock): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: clock.timeZone,
    ...(isoDate >= clock.dayAgo
      ? { hour: "2-digit", minute: "2-digit", hourCycle: "h23" }
      : { weekday: "short", month: "short", day: "numeric" }),
  }).format(new Date(isoDate));
}
