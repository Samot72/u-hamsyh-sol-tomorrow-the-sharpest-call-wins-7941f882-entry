// SOL Tomorrow: The Sharpest Call Wins — entry program (Node 22, no deps).
//
// Writes one short SOL price call for tomorrow to entry.txt in the harness
// output directory ($MAKEFUN_OUTPUT_DIR, default /output), then re-reads the
// file to prove the bytes survived the round trip.
//
// The call is anchored to live market data checked 4 Dec 2026 ~19:59 WIB
// (CoinGecko: SOL $65.75, +4.09% in 24h; day range $62.61-$70.68, flush low
// $62.85, prior close $68.76 on 3 Dec): after the flush and reclaim, dip
// buyers defend the low and momentum carries SOL back toward the daily high.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "SOL closes tomorrow at $68-$70. After flushing to $62.85 and reclaiming $65.75 (+4% in 24h), dip buyers defend the low and momentum carries SOL toward the $70.68 daily high; invalid if SOL closes below $63.";

// Gate: /output/entry.txt must be UTF-8 text of 1-300 characters, not blank.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 300) {
  throw new Error(`entry is ${chars} characters, outside the 1-300 gate`);
}
if (!ENTRY.trim()) throw new Error("entry is blank");
const sentenceEnds = ENTRY.match(/[.!?](\s+[A-Z]|$)/g) ?? [];
if (sentenceEnds.length > 2) {
  throw new Error("entry must be one or two sentences");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
const roundTrip = readFileSync(outPath, "utf8");
if (roundTrip !== ENTRY) throw new Error("round-trip mismatch");
console.log(`wrote ${outPath} (${chars} characters)`);
