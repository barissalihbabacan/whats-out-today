import type { Story } from "@/types/Story";
import type { TopicInfo } from "@/types/TopicInfo";
import type { TopicStories } from "@/types/TopicStories";

export type PageLayout = {
  readonly lead: Story | undefined;
  readonly seconds: readonly Story[];
  readonly sections: readonly TopicStories[];
  readonly quietTopics: readonly TopicInfo[];
};
