"use client";

import { AdSlot } from "@/components/ads/AdSlot";
import { ControlBar } from "@/components/controls/ControlBar";
import { TopicDrawer } from "@/components/controls/TopicDrawer";
import { TopicsButton } from "@/components/controls/TopicsButton";
import { SiteFooter } from "@/components/footer/SiteFooter";
import { Masthead } from "@/components/masthead/Masthead";
import { Band } from "@/components/page/Band";
import { LeadBand } from "@/components/page/LeadBand";
import { Notice } from "@/components/page/Notice";
import { QuietTopics } from "@/components/page/QuietTopics";
import { topics } from "@/data/topics";
import { AdPlacement } from "@/enums/AdPlacement";
import { Period } from "@/enums/Period";
import { Spacing } from "@/enums/Spacing";
import { TopicGroup } from "@/enums/TopicGroup";
import { View } from "@/enums/View";
import { useFollowedTopics } from "@/hooks/useFollowedTopics";
import { useReaderClock } from "@/hooks/useReaderClock";
import { useTabChoice } from "@/hooks/useTabChoice";
import { isInPeriod } from "@/lib/isInPeriod";
import { layOutPage } from "@/lib/layOutPage";
import type { FrontPageProps } from "@/types/FrontPageProps";

export function FrontPage({ headlines }: FrontPageProps) {
  const [period, setPeriod] = useTabChoice("period", Object.values(Period), Period.Today);
  const [view, setView] = useTabChoice("view", Object.values(View), View.Everything);
  const clock = useReaderClock(headlines.builtAt);
  const followed = useFollowedTopics();
  const shownTopics =
    view === View.Following ? topics.filter((topic) => followed.topics.has(topic.id)) : topics;
  const layout = layOutPage(
    headlines.stories.filter((story) => isInPeriod(story, period, clock)),
    shownTopics,
  );

  return (
    <div className={`min-h-dvh ${Spacing.Page}`}>
      <Masthead builtAt={headlines.builtAt} clock={clock} />
      <ControlBar
        period={period}
        view={view}
        followedCount={followed.topics.size}
        onPeriodChange={setPeriod}
        onViewChange={setView}
      />
      <TopicDrawer followed={followed} />
      <main>
        {shownTopics.length === 0 && (
          <Notice message="You are not following a topic yet.">
            <TopicsButton label="Choose topics" isHighlighted />
          </Notice>
        )}
        {layout.lead !== undefined && (
          <>
            <LeadBand lead={layout.lead} seconds={layout.seconds} clock={clock} />
            <AdSlot placement={AdPlacement.Front} hasInvitation />
          </>
        )}
        <Band
          title="Just out"
          sections={layout.sections.filter((section) => section.topic.group === TopicGroup.Releases)}
          clock={clock}
        />
        <AdSlot placement={AdPlacement.Middle} />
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
