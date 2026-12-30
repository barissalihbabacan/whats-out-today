import type { ReaderClock } from "@/types/ReaderClock";

export function formatFullMoment(isoDate: string, clock: ReaderClock): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: clock.timeZone,
    weekday: "long",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(new Date(isoDate));
}
