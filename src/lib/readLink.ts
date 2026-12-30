import { decodeXML } from "entities";
import { readText } from "@/lib/readText";
import { toList } from "@/lib/toList";
import { toRecord } from "@/lib/toRecord";

/** Returns the entry's web address, or an empty string when it has no safe one. */
export function readLink(link: unknown): string {
  const atomLink = toList(link)
    .map(toRecord)
    .find((item) => item["@rel"] === undefined || item["@rel"] === "alternate");
  const href = atomLink?.["@href"];
  const address = decodeXML(typeof href === "string" ? href : readText(link)).trim();

  return /^https?:\/\//i.test(address) && URL.canParse(address) ? address : "";
}
