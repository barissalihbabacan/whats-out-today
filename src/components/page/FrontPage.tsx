"use client";

import { useState } from "react";
import { ControlBar } from "@/components/controls/ControlBar";
import { TopicPicker } from "@/components/controls/TopicPicker";
import { Masthead } from "@/components/masthead/Masthead";
import { Band } from "@/components/page/Band";
import { LeadBand } from "@/components/page/LeadBand";
import { Notice } from "@/components/page/Notice";
import { QuietTopics } from "@/components/page/QuietTopics";
import { SiteFooter } from "@/components/page/SiteFooter";
import { topics } from "@/data/topics";
import { Period } from "@/enums/Period";
import { Spacing } from "@/enums/Spacing";
import { TopicGroup } from "@/enums/TopicGroup";
import { View } from "@/enums/View";
import { useFollowedTopics } from "@/hooks/useFollowedTopics";
import { useReaderClock } from "@/hooks/useReaderClock";
import { isInPeriod } from "@/lib/isInPeriod";
import { layOutPage } from "@/lib/layOutPage";
import type { FrontPageProps } from "@/types/FrontPageProps";

export function FrontPage({ edition }: FrontPageProps) {
  const [period, setPeriod] = useState(Period.Today);
  const [view, setView] = useState(View.Everything);
  const clock = useReaderClock(edition.builtAt);
  const followed = useFollowedTopics();
  const shownTopics =
    view === View.Following ? topics.filter((topic) => followed.topics.has(topic.id)) : topics;
  const layout = layOutPage(
    edition.stories.filter((story) => isInPeriod(story, period, clock)),
    shownTopics,
  );

  return (
    <div className={`min-h-dvh ${Spacing.Page}`}>
      <Masthead builtAt={edition.builtAt} clock={clock} />
      <ControlBar period={period} view={view} onPeriodChange={setPeriod} onViewChange={setView} />
      <TopicPicker followed={followed} />
      <main>
        {shownTopics.length === 0 && (
          <Notice message="You are not following a topic yet. Pick a few from the list above." />
        )}
        {layout.lead !== undefined && (
          <LeadBand lead={layout.lead} seconds={layout.seconds} clock={clock} />
        )}
        <Band
          title="Just out"
          sections={layout.sections.filter((section) => section.topic.group === TopicGroup.Releases)}
          clock={clock}
        />
        <Band
          title="In the news"
          sections={layout.sections.filter((section) => section.topic.group === TopicGroup.News)}
          clock={clock}
        />
        <QuietTopics
          topics={layout.quietTopics}
          period={period}
          onShowWeek={() => {
            setPeriod(Period.Week);
          }}
        />
      </main>
      <SiteFooter />
    </div>
  );
}
