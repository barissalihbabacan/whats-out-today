import type { Topic } from "@/enums/Topic";
import type { TopicGroup } from "@/enums/TopicGroup";

export type TopicInfo = {
  readonly id: Topic;
  readonly name: string;
  readonly group: TopicGroup;
};
