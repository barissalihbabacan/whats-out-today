import { readText } from "@/lib/readText";
import { toList } from "@/lib/toList";
import { toPlainText } from "@/lib/toPlainText";
import { toRecord } from "@/lib/toRecord";
import type { UnknownRecord } from "@/types/UnknownRecord";

/** RSS names authors in `dc:creator`, Atom in `author`. A plain RSS `author` is often an e-mail address. */
export function readAuthors(entry: UnknownRecord): string {
  return [
    ...toList(entry["dc:creator"]).map(readText),
    ...toList(entry.author).map((author) => readText(toRecord(author).name)),
  ]
    .map(toPlainText)
    .filter((name) => name !== "")
    .join(", ");
}
