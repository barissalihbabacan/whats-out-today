import type { Story } from "@/types/Story";

export type FullStory = Story & {
  /** The opening paragraphs, as far as the feed itself gives them away. */
  readonly excerpt: readonly string[];
};
