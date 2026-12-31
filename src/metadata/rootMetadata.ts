import type { Metadata } from "next";
import { siteName } from "@/lib/siteName";
import { siteUrl } from "@/lib/siteUrl";

/** What every page shares. Titles and share images belong to the pages themselves. */
export const rootMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteName, template: `%s | ${siteName}` },
  applicationName: siteName,
  formatDetection: { telephone: false, address: false, email: false },
};
