import type { Story } from "@/types/Story";

export type Headlines = {
  readonly builtAt: string;
  readonly stories: readonly Story[];
};
