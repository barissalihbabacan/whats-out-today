import { readFile } from "node:fs/promises";
import { editionPath } from "@/lib/editionPath";
import { isFullStory } from "@/lib/isFullStory";
import { readText } from "@/lib/readText";
import { toList } from "@/lib/toList";
import { toRecord } from "@/lib/toRecord";
import type { Edition } from "@/types/Edition";

/** Every page of one build reads the same file, so the front page never links to a missing story. */
export async function readEdition(): Promise<Edition> {
  const saved: unknown = JSON.parse(await readFile(editionPath, "utf8"));
  const edition = toRecord(saved);

  return {
    builtAt: readText(edition.builtAt),
    stories: toList(edition.stories).filter(isFullStory),
  };
}
