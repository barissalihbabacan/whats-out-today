import { glob, readFile, writeFile } from "node:fs/promises";
import { insertContentPolicy } from "@/lib/insertContentPolicy";

const paths = await Array.fromAsync(glob("out/**/*.html"));

await Promise.all(
  paths.map(async (path) => {
    await writeFile(path, insertContentPolicy(await readFile(path, "utf8")));
  }),
);
console.log(`[protect] ${String(paths.length)} pages have a content policy`);
