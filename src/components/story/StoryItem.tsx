import { StoryMeta } from "@/components/story/StoryMeta";
import { Gap } from "@/enums/Gap";
import { Rule } from "@/enums/Rule";
import { Spacing } from "@/enums/Spacing";
import { Typography } from "@/enums/Typography";
import type { StoryProps } from "@/types/StoryProps";

export function StoryItem({ story, clock }: StoryProps) {
  return (
    <li className={`flex flex-col ${Gap.Tight} ${Rule.Hairline} ${Spacing.Story}`}>
      <h4 className={`wrap-break-word ${Typography.Headline}`}>
        <a href={story.url} className={Typography.Link}>
          {story.title}
        </a>
      </h4>
      <StoryMeta story={story} clock={clock} />
    </li>
  );
}
