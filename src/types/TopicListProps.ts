import type { FollowedTopics } from "@/types/FollowedTopics";
import type { TopicInfo } from "@/types/TopicInfo";

export type TopicListProps = {
  readonly title: string;
  readonly topics: readonly TopicInfo[];
  readonly followed: FollowedTopics;
};
