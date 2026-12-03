import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I put 'per my last email' in my will, so my coworkers will finally read something I wrote.";

if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${ENTRY.length}`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY + "\n", "utf8");
// Read back and verify byte-for-byte so a silent write failure cannot pass.
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY + "\n") {
  throw new Error("read-back mismatch: entry.txt does not match the entry");
}
console.log(`wrote ${ENTRY.length} characters to ${outPath} (read-back verified)`);
