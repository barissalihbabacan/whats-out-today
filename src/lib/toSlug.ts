import { createHash } from "node:crypto";

/** A readable name plus a mark made from the address, so equal titles get different pages. */
export function toSlug(title: string, url: string): string {
  const name = title
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[\u0300-\u036f'\u2019]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .slice(0, 60)
    .replace(/^-+|-+$/g, "");
  const mark = createHash("sha256").update(url).digest("hex").slice(0, 8);

  return name === "" ? mark : `${name}-${mark}`;
}
