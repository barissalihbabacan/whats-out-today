import type { MetadataRoute } from "next";
import { frontDescription } from "@/data/frontDescription";
import { siteName } from "@/lib/siteName";

/** Lets readers add the paper to their home screen. The colours match globals.css. */
export function createManifest(): MetadataRoute.Manifest {
  return {
    name: siteName,
    short_name: "Out Today",
    description: frontDescription.description,
    start_url: "/",
    display: "standalone",
    background_color: "#f5f2ea",
    theme_color: "#f5f2ea",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
