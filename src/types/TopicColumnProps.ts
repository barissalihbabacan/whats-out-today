import type { ReaderClock } from "@/types/ReaderClock";
import type { TopicStories } from "@/types/TopicStories";

export type TopicColumnProps = {
  readonly section: TopicStories;
  readonly clock: ReaderClock;
};
