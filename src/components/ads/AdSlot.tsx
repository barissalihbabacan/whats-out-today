import { SponsorAd } from "@/components/ads/SponsorAd";
import { SponsorInvitation } from "@/components/ads/SponsorInvitation";
import { ads } from "@/data/ads";
import type { AdSlotProps } from "@/types/AdSlotProps";

export function AdSlot({ placement, hasInvitation = false }: AdSlotProps) {
  const ad = ads[placement];

  if (ad !== undefined) {
    return <SponsorAd ad={ad} placement={placement} />;
  }

  return hasInvitation ? <SponsorInvitation /> : null;
}
