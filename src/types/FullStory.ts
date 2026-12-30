import type { Story } from "@/types/Story";

export type FullStory = Story & {
  /** As much of the text as the feed itself gives away. */
  readonly excerpt: string;
};
