import type { Story } from "@/types/Story";

export type Edition = {
  readonly builtAt: string;
  readonly stories: readonly Story[];
};
