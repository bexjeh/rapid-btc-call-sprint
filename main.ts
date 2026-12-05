// Rapid BTC Call Sprint — make.fun entry (u-anii-rapid-btc-call-sprint-5befcdb8)
//
// Writes a single committed line calling where Bitcoin goes next,
// after the drop below $46,000, to /output/entry.txt.
//
// Market grounding (re-checked 5 Dec 2026, ~01:05 UTC):
// - BTC ~$44,700-$45,100, down ~15-17% in 24h and ~19-20% in a week.
// - Intraday low $42,000 on 4 Dec; the bounce to ~$45,000 followed it,
//   then faded back toward $44,000 — the low has not been retested yet.
// - Record $715.6M spot-ETF outflows on 3 Dec; sellers dominated flow
//   (delta -$170.4M) with $156M longs liquidated vs $37M shorts.
// - BTC trades below its realized price (~$52,900, the average price at
//   which every coin last moved), so the average holder is underwater —
//   the first such breach in nearly three years.
// - Worst week since Nov 2022 (FTX collapse).
//
// The call: the bounce is short-covering, not fresh buying — ETF money
// is leaving, sellers own the flow, and holders are underwater below
// realized price — so Bitcoin retests the $42,000 low by Sunday.
//
// No network access at run time; the line is baked into this file.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Bitcoin retests $42,000 by Sunday: record $716M ETF outflows, sellers dominating flow, and holders underwater below $52,900 realized price.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log(`Wrote ${ENTRY.length} chars to /output/entry.txt`);
console.log(ENTRY);
