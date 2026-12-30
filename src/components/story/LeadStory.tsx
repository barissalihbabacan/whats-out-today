import { StoryLink } from "@/components/story/StoryLink";
import { StoryMeta } from "@/components/story/StoryMeta";
import { Gap } from "@/enums/Gap";
import { Typography } from "@/enums/Typography";
import type { StoryProps } from "@/types/StoryProps";

export function LeadStory({ story, clock }: StoryProps) {
  return (
    <article className={`flex flex-col ${Gap.Wide}`}>
      <h2 className={Typography.Lead}>
        <StoryLink story={story} />
      </h2>
      {story.summary !== "" && <p className={`w-full lg:w-3/4 ${Typography.Deck}`}>{story.summary}</p>}
      <StoryMeta story={story} clock={clock} />
    </article>
  );
}
