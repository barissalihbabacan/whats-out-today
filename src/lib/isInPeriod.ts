import { Period } from "@/enums/Period";
import { dayLength } from "@/lib/dayLength";
import { toDayKey } from "@/lib/toDayKey";
import type { ReaderClock } from "@/types/ReaderClock";
import type { Story } from "@/types/Story";

/** "Today" is the last 24 hours, so that it is not empty after midnight. "This week" is today and the six days before it. */
export function isInPeriod(story: Story, period: Period, clock: ReaderClock): boolean {
  if (period === Period.Today) {
    return story.publishedAt >= clock.dayAgo;
  }

  const firstDay = new Date(Date.parse(clock.today) - 6 * dayLength).toISOString().slice(0, 10);

  return toDayKey(new Date(story.publishedAt), clock.timeZone) >= firstDay;
}
