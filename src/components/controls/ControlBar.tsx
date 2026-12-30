import { Choice } from "@/components/controls/Choice";
import { ThemeButton } from "@/components/controls/ThemeButton";
import { TopicsButton } from "@/components/controls/TopicsButton";
import { Color } from "@/enums/Color";
import { Gap } from "@/enums/Gap";
import { Period } from "@/enums/Period";
import { Rule } from "@/enums/Rule";
import { Spacing } from "@/enums/Spacing";
import { View } from "@/enums/View";
import type { ControlBarProps } from "@/types/ControlBarProps";

export function ControlBar({
  period,
  view,
  followedCount,
  onPeriodChange,
  onViewChange,
}: ControlBarProps) {
  return (
    <div
      className={`sticky top-0 z-10 flex flex-wrap justify-between ${Color.Page} ${Gap.Medium} ${Rule.Bottom} ${Spacing.Bar}`}
    >
      <div role="group" aria-label="Period" className={`flex ${Gap.Tight} ${Spacing.ChoicePull}`}>
        <Choice
          label="Today"
          isActive={period === Period.Today}
          onSelect={() => {
            onPeriodChange(Period.Today);
          }}
        />
        <Choice
          label="This week"
          isActive={period === Period.Week}
          onSelect={() => {
            onPeriodChange(Period.Week);
          }}
        />
      </div>
      <div role="group" aria-label="Topics and theme" className={`flex ${Gap.Tight}`}>
        <Choice
          label="Everything"
          isActive={view === View.Everything}
          onSelect={() => {
            onViewChange(View.Everything);
          }}
        />
        <Choice
          label="Following"
          isActive={view === View.Following}
          onSelect={() => {
            onViewChange(View.Following);
          }}
        />
        <TopicsButton label={followedCount > 0 ? `Topics (${String(followedCount)})` : "Topics"} />
        <ThemeButton />
      </div>
    </div>
  );
}
