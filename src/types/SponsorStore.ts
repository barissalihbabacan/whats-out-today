/** The part of a Cloudflare KV namespace that the form needs. */
export type SponsorStore = {
  readonly put: (key: string, value: string, options: { readonly expirationTtl: number }) => Promise<void>;
};
