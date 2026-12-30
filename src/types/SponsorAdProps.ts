import type { AdPlacement } from "@/enums/AdPlacement";
import type { Ad } from "@/types/Ad";

export type SponsorAdProps = {
  readonly ad: Ad;
  readonly placement: AdPlacement;
};
