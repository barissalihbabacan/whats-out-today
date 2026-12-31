import { createHash } from "node:crypto";

/**
 * A policy that lets a page run only its own files and the inline scripts it was built with.
 * A script that slips in through a feed or in any other way is blocked by the browser.
 */
export function createContentPolicy(html: string): string {
  const inlineScripts = [...html.matchAll(/<script(?![^>]*\ssrc=)([^>]*)>([\s\S]*?)<\/script>/g)]
    .filter(([, attributes = ""]) => !attributes.includes("application/ld+json"))
    .map(([, , code = ""]) => `'sha256-${createHash("sha256").update(code).digest("base64")}'`);

  return [
    "default-src 'none'",
    ["script-src 'self'", ...new Set(inlineScripts)].join(" "),
    "style-src 'self'",
    "font-src 'self'",
    "img-src 'self' data:",
    "connect-src 'self'",
    "manifest-src 'self'",
    "form-action 'self'",
    "base-uri 'none'",
  ].join("; ");
}
