import { createContentPolicy } from "@/lib/createContentPolicy";

/** Puts the policy before anything that loads, right after the character set. */
export function insertContentPolicy(html: string): string {
  const start = /<head><meta charSet="utf-8"\/>/i;

  if (!start.test(html)) {
    throw new Error("The page does not start as expected, so it can't get a content policy.");
  }

  return html.replace(
    start,
    (head) => `${head}<meta http-equiv="Content-Security-Policy" content="${createContentPolicy(html)}"/>`,
  );
}
