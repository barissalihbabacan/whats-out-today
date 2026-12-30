import type { ReaderClock } from "@/types/ReaderClock";
import type { Story } from "@/types/Story";

export type LeadBandProps = {
  readonly lead: Story;
  readonly seconds: readonly Story[];
  readonly clock: ReaderClock;
};
