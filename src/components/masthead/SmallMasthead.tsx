import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Gap } from "@/enums/Gap";
import { Rule } from "@/enums/Rule";
import { Spacing } from "@/enums/Spacing";
import { Typography } from "@/enums/Typography";

export function SmallMasthead() {
  return (
    <header
      className={`flex flex-wrap items-center justify-between ${Gap.Medium} ${Rule.HeavyBottom} ${Spacing.Bar}`}
    >
      <Link href="/" className={`flex items-center whitespace-nowrap ${Gap.Medium} ${Typography.SmallNameplate}`}>
        <Logo />
        What&rsquo;s Out Today
      </Link>
      <Link href="/" className={`${Typography.Control} ${Typography.Link}`}>
        Back to the front page
      </Link>
    </header>
  );
}
