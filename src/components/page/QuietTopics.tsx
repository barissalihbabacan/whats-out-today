import { Color } from "@/enums/Color";
import { Period } from "@/enums/Period";
import { Rule } from "@/enums/Rule";
import { Spacing } from "@/enums/Spacing";
import { Typography } from "@/enums/Typography";
import type { QuietTopicsProps } from "@/types/QuietTopicsProps";

export function QuietTopics({ topics, period, onShowWeek }: QuietTopicsProps) {
  if (topics.length === 0) {
    return null;
  }

  const names = new Intl.ListFormat("en").format(topics.map((topic) => topic.name));
  const isToday = period === Period.Today;

  return (
    <p className={`${Typography.Control} ${Color.Faded} ${Rule.Thin} ${Spacing.Bar}`}>
      {isToday ? "Nothing new today in" : "Nothing this week in"} {names}.{" "}
      {isToday && (
        <button type="button" onClick={onShowWeek} className="underline">
          See this week
        </button>
      )}
    </p>
  );
}
