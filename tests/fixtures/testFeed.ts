import { Topic } from "@/enums/Topic";
import type { Feed } from "@/types/Feed";

export const testFeed: Feed = {
  source: "Test Source",
  url: "https://example.com/feed",
  topic: Topic.Books,
  hasSummary: true,
};
