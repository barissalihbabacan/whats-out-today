import { LeadStory } from "@/components/story/LeadStory";
import { SecondStory } from "@/components/story/SecondStory";
import { Columns } from "@/enums/Columns";
import { Gap } from "@/enums/Gap";
import { Rule } from "@/enums/Rule";
import { Spacing } from "@/enums/Spacing";
import type { LeadBandProps } from "@/types/LeadBandProps";

export function LeadBand({ lead, seconds, clock }: LeadBandProps) {
  return (
    <section aria-label="Top stories" className={`grid ${Columns.Lead} ${Gap.Wide} ${Spacing.Lead}`}>
      <LeadStory story={lead} clock={clock} />
      <div className={`flex flex-col ${Gap.Wide}`}>
        {seconds.map((story, index) => (
          <div key={story.slug} className={index > 0 ? `${Rule.Hairline} ${Spacing.AfterRule}` : undefined}>
            <SecondStory story={story} clock={clock} />
          </div>
        ))}
      </div>
    </section>
  );
}
