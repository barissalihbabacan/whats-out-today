import type { StoryParams } from "@/types/StoryParams";

export type StoryRouteProps = {
  readonly params: Promise<StoryParams>;
};
