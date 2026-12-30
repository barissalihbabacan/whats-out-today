import type { ReaderClock } from "@/types/ReaderClock";
import type { Story } from "@/types/Story";

export type StoryProps = {
  readonly story: Story;
  readonly clock: ReaderClock;
};
