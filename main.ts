import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { SENTENCE } from "./sentence.ts";

const outputPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

const length = Array.from(SENTENCE).length;
if (length < 1 || length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${length}`);
}

await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, SENTENCE, "utf8");

console.log(`wrote ${outputPath} (${length} chars)`);
