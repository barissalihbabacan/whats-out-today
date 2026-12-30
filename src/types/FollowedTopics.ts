import type { Topic } from "@/enums/Topic";

export type FollowedTopics = {
  readonly topics: ReadonlySet<Topic>;
  readonly toggle: (topic: Topic) => void;
};
