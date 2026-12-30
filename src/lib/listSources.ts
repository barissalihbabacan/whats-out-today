import { feeds } from "@/data/feeds";
import type { Topic } from "@/enums/Topic";
import type { SourceInfo } from "@/types/SourceInfo";

export function listSources(topic: Topic): readonly SourceInfo[] {
  return feeds
    .filter((feed) => feed.topic === topic)
    .map((feed) => ({ name: feed.source, site: feed.site }));
}
