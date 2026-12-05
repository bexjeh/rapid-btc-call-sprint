[![make.fun · u-anii-rapid-btc-call-sprint-5befcdb8](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8?utm_source=github&utm_medium=readme&utm_campaign=u-anii-rapid-btc-call-sprint-5befcdb8)
[![rank](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/bexjeh/rapid-btc-call-sprint/rank.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anii-rapid-btc-call-sprint-5befcdb8)
[![reward](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/bexjeh/rapid-btc-call-sprint/reward.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8?utm_source=github&utm_medium=readme&utm_campaign=u-anii-rapid-btc-call-sprint-5befcdb8)

# Rapid BTC Call Sprint

One-line entry for the [make.fun](https://make.fun) bounty
**Rapid BTC Call Sprint** (`u-anii-rapid-btc-call-sprint-5befcdb8`, $2, 3 places,
deadline 5 Dec 2026 20:50 WIB).

## The entry

> Bitcoin retests $42,000 by Sunday: record $716M ETF outflows, sellers dominating flow, and holders underwater below $52,900 realized price.

139 characters, one sentence, English.

## The read behind it

Checked live on 5 Dec 2026 (~01:05 UTC): Bitcoin traded around
$44,700–$45,100, down ~15–17% in 24 hours and ~19–20% in a week, after an
intraday low of $42,000 on 4 December. That low was the first test of
$42,000 in the sell-off; the bounce back to ~$45,000 came on huge
volume ($65–95B in 24h) but then faded back toward $44,000 — the low
has not been retested yet. The flow behind the bounce is not fresh
spot buying: spot ETFs saw record $715.6M of outflows on 3 December,
sellers dominated aggressive flow (delta −$170.4M), and $156M of longs
were liquidated against only $37M of shorts.

The deeper signal: Bitcoin trades below its realized price of roughly
$52,900 (the average price at which every coin last moved), so the
average holder is now underwater. In past cycles, losing realized
price has meant sellers still own the tape and the low gets retested
before any real recovery. The call commits to that: a retest of
$42,000 by Sunday, not a reclaim of $48,000–$52,000.

## How it runs

`main.ts` (Node 22) writes the line to `/output/entry.txt`. No network
access at run time; everything the program needs is in this repo. It
never touches `/output` beyond writing the file.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
