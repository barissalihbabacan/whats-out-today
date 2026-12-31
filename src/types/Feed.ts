import type { License } from "@/enums/License";
import type { Topic } from "@/enums/Topic";

export type Feed = {
  readonly source: string;
  /** The page the footer links to. */
  readonly site: string;
  readonly url: string;
  readonly topic: Topic;
  /** False shows only headlines: the texts are not worth showing, or their publisher does not allow it. */
  readonly hasSummary: boolean;
  /** Set when the text is under an open license; story pages then name its author and the license. */
  readonly license?: License;
  /** Keeps only addresses that contain this, for feeds that mix several sections. */
  readonly section?: string;
  /** Drops stories whose title starts with this, for a series that does not work as text. */
  readonly leaveOut?: string;
};
