import { StoryLink } from "@/components/story/StoryLink";
import { StoryMeta } from "@/components/story/StoryMeta";
import { Gap } from "@/enums/Gap";
import { Rule } from "@/enums/Rule";
import { Spacing } from "@/enums/Spacing";
import { Typography } from "@/enums/Typography";
import type { StoryProps } from "@/types/StoryProps";

export function StoryItem({ story, clock }: StoryProps) {
  return (
    <li className={`flex flex-col ${Gap.Tight} ${Rule.Hairline} ${Spacing.Story}`}>
      <h4 className={`line-clamp-4 wrap-break-word ${Typography.Headline}`}>
        <StoryLink story={story} />
      </h4>
      <StoryMeta story={story} clock={clock} />
    </li>
  );
}
