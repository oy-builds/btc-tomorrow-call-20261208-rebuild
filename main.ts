// BTC Tomorrow: Sharpest Price Call Wins
// Writes a one-call BTC price prediction for tomorrow (9 December 2026)
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Final call: committed long to a $50,000 test — the rebound off Saturday's
// capitulation low is still squeezing shorts into the round-number reclaim,
// and a daily close below $45,000 would kill the thesis outright.
const call =
  "Tomorrow BTC runs to $50,000 as the rebound off Saturday's $40,875 capitulation low keeps squeezing shorts into the round-number reclaim. Call dead on a daily close below $45,000.";

writeFileSync(join(outDir, "entry.txt"), call, "utf8");
console.log(`Wrote ${call.length} characters to ${join(outDir, "entry.txt")}`);
