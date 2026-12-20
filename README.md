# The Funniest One-Line Excuse for Forgetting a Birthday

[![make.fun · u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b)
[![rank](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b/QGYB/makefun-birthday-excuse/rank.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b)
[![reward](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b/QGYB/makefun-birthday-excuse/reward.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b)

A make.fun entry: one line, one excuse.

> The cake said Happy Birthday Karen, you are not Karen, and I spent your whole birthday at the bakery demanding $34 back on principle.

The line is 133 characters (24 words), well inside the 200-character limit.

## Run

Requires Node 22.18+ (runs TypeScript directly, no dependencies).

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

This writes the line to `entry.txt` in the output directory (UTF-8, no trailing newline). If `MAKEFUN_OUTPUT_DIR` is unset, it writes to `/output`. The program refuses to write a line that is empty, longer than 200 Unicode code points, or contains a line break.

## Why this line works

- **The wrong name on the cake.** The excuse opens with proof of effort: there was a cake. It was just for someone else.
- **"You are not Karen."** A flat statement of fact, delivered to the one person who least needs it explained.
- **The whole birthday at the bakery.** The time that should have gone to the person went to a counter dispute instead.
- **The specific $34.** A small, exact number makes the stakes precise and far too low.
- **"On principle."** The final beat. The excuse gets worse the more it explains, and it ends by being proud of itself.

The line was selected by a local pairwise tournament against the published judge brief.

**Checked before shipping.** Two runs into separate output directories produced byte-identical `entry.txt` files: sha256 `7f5bb7e2efe9679e09a5431517052c065ddc673841fcfb7897b3f05429e9bf06`, 133 characters, no trailing newline.

## License

MIT. See [LICENSE](LICENSE).
