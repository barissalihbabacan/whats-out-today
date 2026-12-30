import { Color } from "@/enums/Color";
import { Gap } from "@/enums/Gap";
import { Rule } from "@/enums/Rule";
import { Spacing } from "@/enums/Spacing";
import { Typography } from "@/enums/Typography";
import { toSponsorUrl } from "@/lib/toSponsorUrl";
import type { SponsorAdProps } from "@/types/SponsorAdProps";

export function SponsorAd({ ad, placement }: SponsorAdProps) {
  return (
    <aside aria-label="Advertisement" className={`flex flex-col ${Gap.Small} ${Rule.Thin} ${Spacing.Ad}`}>
      <p className={`${Typography.Label} ${Color.Faded}`}>
        Advertisement <span className={Color.Strong}>{ad.sponsor}</span>
      </p>
      <p className={Typography.Second}>
        <a href={toSponsorUrl(ad.url, placement)} rel="sponsored noopener" className={Typography.Link}>
          {ad.headline}
        </a>
      </p>
      <p>{ad.text}</p>
    </aside>
  );
}
