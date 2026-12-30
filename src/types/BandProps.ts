import type { ReaderClock } from "@/types/ReaderClock";
import type { TopicStories } from "@/types/TopicStories";

export type BandProps = {
  readonly title: string;
  readonly sections: readonly TopicStories[];
  readonly clock: ReaderClock;
};
