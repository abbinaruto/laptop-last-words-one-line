// The Funniest One-Line Thing Your Laptop Said Before Dying entry for
// u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658.
// Writes ONE line (1-120 characters, English) to /output/entry.txt:
// a dying laptop's last words at 1% battery.
import { mkdirSync, writeFileSync } from "node:fs";

// A deathbed confession with two jokes in one breath: the charger it
// loved, and the 47 tabs that outlived every promise to read them.
// Short enough to land before the screen goes dark.
const ENTRY =
  "Tell my charger I loved it — and delete the 47 tabs I swore I'd read.";

// Gate self-check (mirrors the sealed scorer): one line, 1-120 chars,
// not only white space.
if (ENTRY.length < 1 || ENTRY.length > 120 || ENTRY.includes("\n")) {
  throw new Error(`entry is ${ENTRY.length} chars, must be one line of 1-120`);
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outDir}/entry.txt`);
