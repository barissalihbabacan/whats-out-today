import { toDayKey } from "@/lib/toDayKey";
import type { ReaderClock } from "@/types/ReaderClock";

/** Today's stories show the hour, older ones the day. */
export function formatMoment(isoDate: string, clock: ReaderClock): string {
  const moment = new Date(isoDate);
  const isToday = toDayKey(moment, clock.timeZone) === clock.today;

  return new Intl.DateTimeFormat("en-US", {
    timeZone: clock.timeZone,
    ...(isToday
      ? { hour: "2-digit", minute: "2-digit", hourCycle: "h23" }
      : { weekday: "short", month: "short", day: "numeric" }),
  }).format(moment);
}
