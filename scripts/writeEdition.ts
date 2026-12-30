import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { editionPath } from "@/lib/editionPath";
import { loadEdition } from "@/lib/loadEdition";

const edition = await loadEdition();

await mkdir(dirname(editionPath), { recursive: true });
await writeFile(editionPath, JSON.stringify(edition));
console.log(`[edition] ${String(edition.stories.length)} stories, ${edition.builtAt}`);
