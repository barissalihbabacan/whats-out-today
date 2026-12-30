import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { ThemeButton } from "@/components/controls/ThemeButton";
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
      <div className={`flex items-center ${Gap.Medium}`}>
        <Link href="/" className={`whitespace-nowrap ${Typography.Control} ${Typography.Link}`}>
          Back to the front page
        </Link>
        <ThemeButton />
      </div>
    </header>
  );
}
