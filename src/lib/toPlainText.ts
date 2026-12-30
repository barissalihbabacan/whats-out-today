import { decodeHTML } from "entities";

/** Feeds send titles and summaries as HTML, often escaped twice. */
export function toPlainText(html: string): string {
  const markup = decodeHTML(html)
    .replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, " ")
    .replace(/<\/?(p|div|br|li|ul|ol|h[1-6]|tr|td|figure|figcaption)\b[^>]*>/gi, " ")
    .replace(/<[^>]*>/g, "");

  return decodeHTML(markup).replace(/\s+/g, " ").trim();
}
