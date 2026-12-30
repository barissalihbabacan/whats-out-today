import type { AdPlacement } from "@/enums/AdPlacement";

export type AdSlotProps = {
  readonly placement: AdPlacement;
  /** Asks for a sponsor while the place has no ad. */
  readonly hasInvitation?: boolean;
};
