import Link from "next/link";
import { Color } from "@/enums/Color";
import { Gap } from "@/enums/Gap";
import { Rule } from "@/enums/Rule";
import { Spacing } from "@/enums/Spacing";
import { Typography } from "@/enums/Typography";

export function SponsorInvitation() {
  return (
    <aside
      aria-label="Sponsor this paper"
      className={`flex flex-wrap items-center justify-between ${Gap.Medium} ${Rule.Thin} ${Spacing.Ad}`}
    >
      <p className={Typography.Second}>This space is open. Would you like to sponsor What&rsquo;s Out Today?</p>
      <Link href="/sponsor" className={`${Typography.Control} ${Color.Highlight} ${Spacing.Button}`}>
        Become a sponsor
      </Link>
    </aside>
  );
}
