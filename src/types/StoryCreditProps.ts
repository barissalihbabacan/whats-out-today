import type { License } from "@/enums/License";

export type StoryCreditProps = {
  /** Empty when the feed names no author. */
  readonly authors: string;
  readonly source: string;
  readonly license: License;
};
