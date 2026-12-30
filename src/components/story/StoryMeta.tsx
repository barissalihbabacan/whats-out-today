import { Color } from "@/enums/Color";
import { Typography } from "@/enums/Typography";
import { formatMoment } from "@/lib/formatMoment";
import type { StoryProps } from "@/types/StoryProps";

export function StoryMeta({ story, clock }: StoryProps) {
  return (
    <p className={`${Typography.Label} ${Color.Faded}`}>
      <span className={Color.Strong}>{story.source}</span>{" "}
      <time dateTime={story.publishedAt}>{formatMoment(story.publishedAt, clock)}</time>
    </p>
  );
}
