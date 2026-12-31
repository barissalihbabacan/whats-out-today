import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/siteUrl";

/** Story pages stay open to crawlers, because only then can they read that they are not to be listed. */
export function createRobots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
