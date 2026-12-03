import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Bitcoin Prediction Price Tomorrow: one forecast text, 1-280 characters,
// for the close of the day after entries close (entries close
// 2026-12-05T14:20:00Z, so the target is the Dec 6 close).
//
// Method (deterministic; the grader runs with no network):
// - Reference price: BTC/USDT 53,078.64 on Binance at 2026-12-03
//   14:43:08 UTC (Finnhub market data via web search), after a
//   -10.68% day: open 59,427.48, low 50,855, previous close 59,427.49.
//   Prior closes held near 59k (Dec 2: 58,934.83; Dec 1: 59,696.32),
//   so 59,427 is the broken support turned overhead resistance.
// - Forecast: 54,800 = reference x 1.0324 (+3.24% over ~3 days,
//   about +1.07%/day): a conservative short-covering bounce off the
//   50,855 capitulation low toward 55,000 round-number resistance,
//   deliberately capped below the broken 59,427 support.
// - Invalidation: a close below the 50,855 low. Room around the call:
//   53,000-56,000 (bounce floor to first resistance zone).
const forecast =
  "BTC closes Dec 6 at $54,800. Breaking $59,427 support to a $50,855 capitulation low, then bouncing to $53,079, sets up short-covering toward $55,000 resistance under heavy overhead supply. Room: $53,000-$56,000; a close below $50,855 invalidates this.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), forecast, "utf8");
