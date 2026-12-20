# The Funniest One-Line Excuse for Forgetting a Birthday

[![make.fun · u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b)
[![rank](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b/QGYB/makefun-birthday-excuse/rank.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b)
[![reward](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b/QGYB/makefun-birthday-excuse/reward.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b)

A make.fun entry: one line, written to `entry.txt` by a dependency-free Node TypeScript program.

> There's a sticky note on my fridge that just says BIRTHDAY!!! and I spent all week thinking, good for them, whoever it is.

The line is 122 characters long.

## Run

Requires Node 22.18 or newer (TypeScript runs directly, no build step, no dependencies).

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

This writes the line to `./out/entry.txt` as UTF-8 with no trailing newline. If `MAKEFUN_OUTPUT_DIR` is unset, the program writes to `/output`. The output directory is created if it does not exist, and the program throws if the line is empty, longer than 200 Unicode code points, or contains a line break.

Checked before shipping: two runs into separate output directories produced byte-identical `entry.txt` files with sha256 `faf3215b16e88c8b03a17fa79987c2506997c6841c9bebd57709c9406d6a75ed`, 122 characters (122 bytes), and no trailing newline.

## Why this line works

- The sticky note proves the reminder existed and was seen all week, so there is no claim of not knowing.
- "just says BIRTHDAY!!!" with no name is the whole failure in one prop.
- "all week" is the damaging detail: the note was seen repeatedly and still never acted on.
- "good for them, whoever it is" is warm, incurious goodwill aimed at nobody.
- The excuse gets worse the longer it explains, because a full week of seeing the note never once turned into asking whose it was.
- It was selected by a local pairwise tournament against the published judge brief and the real round-1 neighbour lines.

## License

MIT. See [LICENSE](LICENSE).
