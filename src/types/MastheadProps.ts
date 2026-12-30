import type { ReaderClock } from "@/types/ReaderClock";

export type MastheadProps = {
  readonly builtAt: string;
  readonly clock: ReaderClock;
};
