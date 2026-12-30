import { Logo } from "@/components/brand/Logo";
import { Gap } from "@/enums/Gap";
import { Rule } from "@/enums/Rule";
import { Spacing } from "@/enums/Spacing";
import { Typography } from "@/enums/Typography";
import { formatDay } from "@/lib/formatDay";
import { formatMoment } from "@/lib/formatMoment";
import type { MastheadProps } from "@/types/MastheadProps";

export function Masthead({ builtAt, clock }: MastheadProps) {
  return (
    <header className={`flex flex-col ${Gap.Row} ${Rule.HeavyBottom} ${Spacing.Masthead}`}>
      <div className={`flex flex-wrap items-center justify-between ${Gap.Medium} ${Rule.Bottom} ${Spacing.MastheadTop} ${Typography.Label}`}>
        <Logo />
        <p>
          <time dateTime={clock.today}>{formatDay(clock.today)}</time>
          <span aria-hidden="true"> / </span>
          Updated <time dateTime={builtAt}>{formatMoment(builtAt, clock)}</time>
        </p>
      </div>
      <h1 className={`whitespace-nowrap ${Typography.Nameplate}`}>What&rsquo;s Out Today</h1>
    </header>
  );
}
