// Gold or Bitcoin: One Line, One Year Out — make.fun remake entry.
// Writes one line of plain text to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Gold: no yield is the cost, but 1,000t a year of central-bank buying is a bid that never gets margin-called; Bitcoin's bid does.";

// Gate: UTF-8 text of 1 to 140 characters, not only white space.
const len = [...ENTRY].length;
if (len < 1 || len > 140 || !ENTRY.trim()) {
  throw new Error(`entry length ${len} out of range`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

// Deterministic by construction: the same constant is written on every run.
console.log(`wrote ${len} code points to ${join(outDir, "entry.txt")}`);
console.log(ENTRY);
