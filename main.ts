// Remake entry for "Gold or Bitcoin: One Line, One Year Out" on make.fun.
// The program emits a single line of plain text as entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Gold: no yield is the cost, but 1,000t a year of central-bank buying is a bid that never gets margin-called; Bitcoin's bid does.";

// The gate accepts UTF-8 text between 1 and 140 characters that is not
// made only of white space, so refuse anything outside that band here.
const count = [...LINE].length;
if (count < 1 || count > 140 || LINE.trim().length === 0) {
  throw new Error(`line of ${count} code points fails the gate`);
}

const target = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(target, { recursive: true });
const file = join(target, "entry.txt");
writeFileSync(file, LINE, "utf8");

// A fixed constant means both graded runs produce the same bytes.
console.log(`wrote ${count} code points to ${file}`);
console.log(LINE);
