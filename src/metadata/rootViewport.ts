import type { Viewport } from "next";

/** Colours the browser's own bars like the page. The values match globals.css. */
export const rootViewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f2ea" },
    { media: "(prefers-color-scheme: dark)", color: "#202124" },
  ],
};
