import type { License } from "@/enums/License";
import type { Story } from "@/types/Story";

export type FullStory = Story & {
  /** The opening paragraphs, as far as the feed itself gives them away. */
  readonly excerpt: readonly string[];
  /** Empty when the feed names no author. */
  readonly authors: string;
  readonly license?: License | undefined;
};
