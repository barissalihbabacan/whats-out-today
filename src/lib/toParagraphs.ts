import { decodeHTML } from "entities";
import { feedNoise } from "@/lib/feedNoise";
import { toPlainText } from "@/lib/toPlainText";

/**
 * Reads only `<p>` elements when there are any, which leaves menus and charts out. Captions and
 * taglines can be `<p>` elements too, so their class tells them apart.
 */
export function toParagraphs(html: string): readonly string[] {
  const markup = decodeHTML(html);
  const found = [...markup.matchAll(/<p\b([^>]*)>([\s\S]*?)<\/p>/gi)]
    .filter(([, attributes = ""]) => !/caption|tagline/i.test(attributes))
    .map(([, , text = ""]) => text);

  return (found.length > 0 ? found : [html])
    .map(toPlainText)
    .filter((paragraph) => paragraph !== "" && !feedNoise.test(paragraph));
}
