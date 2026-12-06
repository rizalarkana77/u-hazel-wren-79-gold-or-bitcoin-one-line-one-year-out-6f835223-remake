# Gold or Bitcoin: One Line, One Year Out (Remake)

[![make.fun](https://make.fun/badge/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223.svg)](https://make.fun/bounty/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223)
[![Rank](https://make.fun/badge/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223/rizalarkana77/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223-remake/rank.svg)](https://make.fun/bounty/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223)
[![Reward](https://make.fun/badge/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223/rizalarkana77/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223-remake/reward.svg)](https://make.fun/bounty/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223)

Remake entry for the [make.fun](https://make.fun) competition
[Gold or Bitcoin: One Line, One Year Out](https://make.fun/bounty/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223):
one line of plain text naming gold or Bitcoin as the better store of
value a year from today, and why.

## The line

> Gold: no yield is the cost, but 1,000t a year of central-bank buying is a bid that never gets margin-called; Bitcoin's bid does.

The argument is the holder base: central banks have bought roughly
1,000 tonnes a year since 2022 and hold through stress, so gold's
marginal bid does not disappear in a drawdown. Bitcoin's marginal bid
is leveraged and can be liquidated. The line names its own cost —
gold pays no yield — rather than pretending the trade-off away.

This remake differs from the original entry, which picked Bitcoin on
a supply-elasticity argument. This line picks gold on an
official-sector demand argument.

## How it runs

`main.ts` (Node 22, standard library only) writes the line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (or `/output/entry.txt`) and checks it
against the gate: UTF-8 text of 1 to 140 characters, not only white
space. The output is a fixed constant, so every run writes identical
bytes.

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`. By entering, the entrant grants make.fun the free,
perpetual, worldwide, non-exclusive licence described in the competition
rules to show and publish the line.
