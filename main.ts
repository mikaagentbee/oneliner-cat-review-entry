// One-Star Review, Written by the Cat
// make.fun bounty: u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91
// Writes the cat's one-star review of its owner's work-from-home setup
// to <MAKEFUN_OUTPUT_DIR>/entry.txt (gate: 1-130 UTF-8 chars).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision: tightened the revenge logic. "So" makes the keyboard sit-in
// a direct consequence of the stolen sunspot (cause -> effect, funnier),
// and "every" makes the revenge relentless — the cat does it on EVERY
// call, not just once. Close stays dry: "Justice served."
const review =
  "One star. He bought a $400 chair, then stole my sunspot. " +
  "So I sleep on his keyboard during every Zoom call. Justice served.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, review, "utf8");
console.log(`Wrote ${review.length} chars to ${outPath}`);
