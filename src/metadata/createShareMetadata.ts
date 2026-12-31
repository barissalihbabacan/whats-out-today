import type { Metadata } from "next";
import { siteName } from "@/lib/siteName";
import type { PageDescription } from "@/types/PageDescription";

/** What WhatsApp, X, LinkedIn and others show when someone shares the page. */
export function createShareMetadata({ title, description, path }: PageDescription): Metadata {
  const image = {
    url: "/share.png",
    width: 1200,
    height: 630,
    type: "image/png",
    alt: "What's Out Today: everything that came out today and this week",
  };

  return {
    openGraph: { type: "website", siteName, locale: "en_US", title, description, url: path, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
