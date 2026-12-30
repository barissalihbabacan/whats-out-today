import { StoryLink } from "@/components/story/StoryLink";
import { StoryMeta } from "@/components/story/StoryMeta";
import { Gap } from "@/enums/Gap";
import { Typography } from "@/enums/Typography";
import type { StoryProps } from "@/types/StoryProps";

export function SecondStory({ story, clock }: StoryProps) {
  return (
    <article className={`flex flex-col ${Gap.Small}`}>
      <h2 className={Typography.Second}>
        <StoryLink story={story} />
      </h2>
      {story.summary !== "" && <p className={Typography.Copy}>{story.summary}</p>}
      <StoryMeta story={story} clock={clock} />
    </article>
  );
}
