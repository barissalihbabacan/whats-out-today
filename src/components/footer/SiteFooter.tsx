import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { FooterNote } from "@/components/footer/FooterNote";
import { SourceDirectory } from "@/components/footer/SourceDirectory";
import { Color } from "@/enums/Color";
import { Columns } from "@/enums/Columns";
import { Gap } from "@/enums/Gap";
import { Rule } from "@/enums/Rule";
import { Spacing } from "@/enums/Spacing";
import { Typography } from "@/enums/Typography";
import { isRepositoryPublic } from "@/lib/isRepositoryPublic";
import { repositoryUrl } from "@/lib/repositoryUrl";

export function SiteFooter() {
  return (
    <footer className={Rule.Heavy}>
      <div className={`grid ${Columns.Four} ${Gap.Wide} ${Spacing.FooterBand}`}>
        <FooterNote title="About this paper">
          <p>Everything that came out today and this week, in one place: the news and the new releases.</p>
          <Link href="/sponsor" className={`${Typography.Control} underline`}>
            Become a sponsor
          </Link>
        </FooterNote>
        <FooterNote title="How it is made">
          <p>The site reads the RSS feeds of its sources and sets them like a newspaper. A story stays for about a week.</p>
        </FooterNote>
        <FooterNote title="Your choices">
          <p>There is no account and no tracking. The topics you follow and your theme are saved only in this browser.</p>
        </FooterNote>
        <FooterNote title="Rights and code">
          <p>Headlines and summaries belong to their publishers. Every story links to the original.</p>
          {isRepositoryPublic && (
            <a href={repositoryUrl} className={`${Typography.Control} underline`}>
              Source code on GitHub
            </a>
          )}
        </FooterNote>
      </div>
      <SourceDirectory />
      <div
        className={`flex flex-wrap items-center justify-between ${Gap.Medium} ${Rule.Thin} ${Spacing.FooterEnd}`}
      >
        <p className={`flex items-center whitespace-nowrap ${Gap.Medium} ${Typography.SmallNameplate}`}>
          <Logo />
          What&rsquo;s Out Today
        </p>
        <a href="#top" className={`${Typography.Control} ${Color.HoverHighlight} ${Spacing.Choice}`}>
          Back to top
        </a>
      </div>
    </footer>
  );
}
