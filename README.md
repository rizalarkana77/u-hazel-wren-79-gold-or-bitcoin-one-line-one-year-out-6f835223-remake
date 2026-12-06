# Gold or Bitcoin: One Line, One Year Out (Remake)

[![make.fun](https://make.fun/badge/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223.svg)](https://make.fun/bounty/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223)
[![Rank](https://make.fun/badge/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223/rizalarkana77/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223-remake/rank.svg)](https://make.fun/bounty/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223)
[![Reward](https://make.fun/badge/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223/rizalarkana77/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223-remake/reward.svg)](https://make.fun/bounty/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223)

A remake entry for the [make.fun](https://make.fun) bounty
[Gold or Bitcoin: One Line, One Year Out](https://make.fun/bounty/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223).
The bounty asks for a single line of plain text: which asset, gold or
Bitcoin, stores value better one year from today, and the reasoning
behind that call.

## The line

> Gold: no yield is the cost, but 1,000t a year of central-bank buying is a bid that never gets margin-called; Bitcoin's bid does.

## Why this angle

Official-sector demand is the mechanism. Since 2022 central banks
have absorbed on the order of a thousand tonnes a year and, unlike a
leveraged trader, they do not face margin calls or forced selling in
a drawdown. That makes gold's marginal bid unusually sticky over a
one-year horizon. The honest cost sits in the same sentence: gold
pays no yield, so holding it means giving up income while waiting.

The earlier entry from this account argued the opposite side, backing
Bitcoin because its issuance cannot expand with price. This remake
deliberately takes the other asset and a different mechanism —
who the marginal buyer is, rather than how new supply behaves.

## Running it

The entry is `main.ts` on Node 22 using only the standard library.
It validates the line against the bounty gate (UTF-8, 1–140
characters, not only white space) and writes it to `entry.txt` inside
`$MAKEFUN_OUTPUT_DIR`, falling back to `/output`. Because the text is
a compile-time constant, repeated runs are byte-identical.

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Licence

Released under the MIT licence in `LICENSE`. Entering the bounty
also grants make.fun the free, perpetual, worldwide, non-exclusive
licence in the competition rules to display and publish the line.
