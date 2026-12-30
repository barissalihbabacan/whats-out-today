"use client";

import { SmallMasthead } from "@/components/masthead/SmallMasthead";
import { SiteFooter } from "@/components/page/SiteFooter";
import { StoryItem } from "@/components/story/StoryItem";
import { Color } from "@/enums/Color";
import { Columns } from "@/enums/Columns";
import { Gap } from "@/enums/Gap";
import { Spacing } from "@/enums/Spacing";
import { Typography } from "@/enums/Typography";
import { useReaderClock } from "@/hooks/useReaderClock";
import { formatFullMoment } from "@/lib/formatFullMoment";
import type { StoryPageProps } from "@/types/StoryPageProps";

export function StoryPage({ builtAt, story, topic, related }: StoryPageProps) {
  const clock = useReaderClock(builtAt);

  return (
    <div className={`flex min-h-dvh flex-col ${Spacing.Page}`}>
      <SmallMasthead />
      <main className={`grid grow content-start ${Columns.Lead} ${Gap.Wide} ${Spacing.Lead}`}>
        <article className={`flex flex-col items-start ${Gap.Wide}`}>
          <p className={Typography.Topic}>{topic.name}</p>
          <h1 className={Typography.Lead}>{story.title}</h1>
          <p className={`${Typography.Control} ${Color.Faded}`}>
            <span className={Color.Strong}>{story.source}</span>{" "}
            <time dateTime={story.publishedAt}>{formatFullMoment(story.publishedAt, clock)}</time>
          </p>
          {story.excerpt !== "" && <p className={Typography.Deck}>{story.excerpt}</p>}
          <a href={story.url} className={`${Typography.Control} ${Color.Highlight} ${Spacing.Button}`}>
            Read the full story at {story.source}
          </a>
        </article>
        {related.length > 0 && (
          <aside className={`flex flex-col ${Gap.Small}`}>
            <h2 className={Typography.Topic}>More in {topic.name}</h2>
            <ul>
              {related.map((item) => (
                <StoryItem key={item.slug} story={item} clock={clock} />
              ))}
            </ul>
          </aside>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
