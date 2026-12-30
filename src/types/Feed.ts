import type { Topic } from "@/enums/Topic";

export type Feed = {
  readonly source: string;
  /** The page the footer links to. */
  readonly site: string;
  readonly url: string;
  readonly topic: Topic;
  readonly hasSummary: boolean;
  /** Keeps only addresses that contain this, for feeds that mix several sections. */
  readonly section?: string;
};
