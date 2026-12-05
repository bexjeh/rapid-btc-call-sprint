# Rapid BTC Call Sprint

One-line entry for the [make.fun](https://make.fun) bounty
**Rapid BTC Call Sprint** (`u-anii-rapid-btc-call-sprint-5befcdb8`, $2, 3 places,
deadline 5 Dec 2026 20:50 WIB).

## The entry

> Bitcoin retests $42,000 by Sunday: the bounce to $45,000 is short-covering, not fresh buying, with holders underwater below $52,900 realized price.

147 characters, one sentence, English.

## The read behind it

Checked live on 5 Dec 2026 (~00:55 UTC): Bitcoin traded around
$44,700–$45,100, down ~15% in 24 hours and ~19% in a week, after an
intraday low of $42,000 on 4 December. That low was the first test of
$42,000 in the sell-off; the bounce back to ~$45,000 came on huge
volume ($65–95B in 24h) but with no sign of fresh spot buying — the
shape of a short-covering rally, not a bottom being bought.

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
