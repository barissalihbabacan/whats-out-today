import type { SponsorStore } from "@/types/SponsorStore";

/** What Cloudflare Pages hands to the function. The binding is missing until it is set up. */
export type SponsorContext = {
  readonly request: Request;
  readonly env: { readonly SPONSOR_REQUESTS?: SponsorStore };
};
