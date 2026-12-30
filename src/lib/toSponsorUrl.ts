import type { AdPlacement } from "@/enums/AdPlacement";

/** Lets sponsors see in their own statistics what this paper brings them. */
export function toSponsorUrl(address: string, placement: AdPlacement): string {
  const url = new URL(address);

  url.searchParams.set("utm_source", "whats-out-today");
  url.searchParams.set("utm_medium", "sponsor");
  url.searchParams.set("utm_campaign", placement);

  return url.href;
}
