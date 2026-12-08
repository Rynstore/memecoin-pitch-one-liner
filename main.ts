import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-Line Memecoin Pitch: LATER ($LATE)
// Name + one sentence only, 1-160 chars, straight-face pitch.
const ENTRY =
  "LATER ($LATE): the memecoin for everyone who was going to buy yesterday, buy tomorrow, and definitely buy next week, with a roadmap that is also coming soon.";

// Gate: 1-160 chars, one sentence, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 160 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} outside gate 1-160`);
}
if ((ENTRY.match(/\./g) ?? []).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}
console.log(`entry length: ${ENTRY.length} chars`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(ENTRY);
