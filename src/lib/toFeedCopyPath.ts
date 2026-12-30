import { createHash } from "node:crypto";
import { join } from "node:path";

export function toFeedCopyPath(url: string): string {
  const name = createHash("sha256").update(url).digest("hex").slice(0, 16);

  return join(process.cwd(), ".edition", "feeds", `${name}.json`);
}
