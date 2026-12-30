import type { FullStory } from "@/types/FullStory";
import type { Story } from "@/types/Story";
import type { TopicInfo } from "@/types/TopicInfo";

export type StoryPageProps = {
  readonly builtAt: string;
  readonly story: FullStory;
  readonly topic: TopicInfo;
  readonly related: readonly Story[];
};
