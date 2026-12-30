import { decodeHTML } from "entities";
import { feedNoise } from "@/lib/feedNoise";
import { toPlainText } from "@/lib/toPlainText";

/** Reads only `<p>` elements when there are any, which leaves menus, charts and captions out. */
export function toParagraphs(html: string): readonly string[] {
  const markup = decodeHTML(html);
  const found = [...markup.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)].map((match) => match[1] ?? "");

  return (found.length > 0 ? found : [html])
    .map(toPlainText)
    .filter((paragraph) => paragraph !== "" && !feedNoise.test(paragraph));
}
