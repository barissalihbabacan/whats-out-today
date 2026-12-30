import type { FullStory } from "@/types/FullStory";

export type Edition = {
  readonly builtAt: string;
  readonly stories: readonly FullStory[];
};
