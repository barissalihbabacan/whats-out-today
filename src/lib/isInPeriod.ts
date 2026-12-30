import { Period } from "@/enums/Period";
import { dayLength } from "@/lib/dayLength";
import { toDayKey } from "@/lib/toDayKey";
import type { ReaderClock } from "@/types/ReaderClock";
import type { Story } from "@/types/Story";

/** "This week" is today and the six days before it. */
export function isInPeriod(story: Story, period: Period, clock: ReaderClock): boolean {
  const day = toDayKey(new Date(story.publishedAt), clock.timeZone);

  if (period === Period.Today) {
    return day === clock.today;
  }

  const firstDay = new Date(Date.parse(clock.today) - 6 * dayLength).toISOString().slice(0, 10);

  return day >= firstDay;
}
