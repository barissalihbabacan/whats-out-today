import { Color } from "@/enums/Color";
import { Rule } from "@/enums/Rule";
import { Spacing } from "@/enums/Spacing";
import { Typography } from "@/enums/Typography";
import type { SponsorPlaceProps } from "@/types/SponsorPlaceProps";

export function SponsorPlace({ name, description }: SponsorPlaceProps) {
  return (
    <li className={`${Rule.Hairline} ${Spacing.Story}`}>
      <p className={Typography.Headline}>{name}</p>
      <p className={Color.Faded}>{description}</p>
    </li>
  );
}
