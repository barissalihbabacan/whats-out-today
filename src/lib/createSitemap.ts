import type { MetadataRoute } from "next";
import { readEdition } from "@/lib/readEdition";
import { siteUrl } from "@/lib/siteUrl";

/** Only the pages that search engines may list; see createStoryMetadata.ts for the others. */
export async function createSitemap(): Promise<MetadataRoute.Sitemap> {
  const { builtAt } = await readEdition();

  return [{ url: `${siteUrl}/`, lastModified: builtAt }, { url: `${siteUrl}/sponsor` }];
}
