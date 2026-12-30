import { feeds } from "@/data/feeds";
import { Color } from "@/enums/Color";
import { Rule } from "@/enums/Rule";
import { Spacing } from "@/enums/Spacing";
import { Typography } from "@/enums/Typography";

export function SiteFooter() {
  const sources = new Intl.ListFormat("en").format(new Set(feeds.map((feed) => feed.source)));

  return (
    <footer className={`${Typography.Label} ${Color.Faded} ${Rule.Heavy} ${Spacing.PageEnd}`}>
      <p>Headlines come from the RSS feeds of {sources}. Each story page links to the original.</p>
      <p>The topics you follow are saved only in this browser.</p>
    </footer>
  );
}
