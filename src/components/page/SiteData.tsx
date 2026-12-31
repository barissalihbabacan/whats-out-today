import { frontDescription } from "@/data/frontDescription";
import { siteName } from "@/lib/siteName";
import { siteUrl } from "@/lib/siteUrl";
import { toSafeJson } from "@/lib/toSafeJson";

/** Tells search engines the name to show for the site. */
export function SiteData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteName,
    url: `${siteUrl}/`,
    description: frontDescription.description,
    inLanguage: "en",
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toSafeJson(data) }} />;
}
