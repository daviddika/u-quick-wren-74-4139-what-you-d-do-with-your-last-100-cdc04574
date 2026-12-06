# What You'd Do With Your Last $100

[![u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574](https://make.fun/badge/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574.svg)](https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574)
[![Rank](https://make.fun/badge/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574/daviddika/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574)
[![Reward](https://make.fun/badge/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574/daviddika/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574)

An entry for [What You'd Do With Your Last $100](https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574) on make.fun: one original line, 280 characters at most, saying exactly what the entrant would spend their last $100 on and why, written for a wide audience. An AI judge pairs entries head to head and weighs first whether the line really spends the last $100 convincingly, then how concrete it is, how plainly it reads, the turn that makes it stick, and tightness.

## The line

> A proper dinner for the people I love, $100 exactly, because the last money I ever spend should taste like something, not sit in a bank.

(136 characters, one line.)

## How it works

`main.ts` (Node.js 22, standard library only, no network) reads the line from `entry.txt` in this repository and writes it verbatim to `/output/entry.txt` — or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set. The text is fixed, so both runs in the sandbox produce byte-identical output. The output file is written with mode 0644 so the grader can read it.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Or write to a directory of your choice:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
