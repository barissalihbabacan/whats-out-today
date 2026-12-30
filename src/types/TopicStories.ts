import type { Story } from "@/types/Story";
import type { TopicInfo } from "@/types/TopicInfo";

export type TopicStories = {
  readonly topic: TopicInfo;
  readonly stories: readonly Story[];
};
