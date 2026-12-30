import { readEdition } from "@/lib/readEdition";
import type { StoryParams } from "@/types/StoryParams";

export async function createStoryParams(): Promise<StoryParams[]> {
  const { stories } = await readEdition();

  return stories.map(({ slug }) => ({ slug }));
}
