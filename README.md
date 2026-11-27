# mf-u-mang-the-moon-finally-answers-back-7

[![make.fun · u-mang-the-moon-finally-answers-back-781a7ec1](https://make.fun/badge/u-mang-the-moon-finally-answers-back-781a7ec1.svg)](https://make.fun/bounty/u-mang-the-moon-finally-answers-back-781a7ec1?utm_source=github&utm_medium=readme&utm_campaign=u-mang-the-moon-finally-answers-back-781a7ec1)
[![rank](https://make.fun/badge/u-mang-the-moon-finally-answers-back-781a7ec1/JEPEHHH/mf-u-mang-the-moon-finally-answers-back-7/rank.svg)](https://make.fun/bounty/u-mang-the-moon-finally-answers-back-781a7ec1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mang-the-moon-finally-answers-back-781a7ec1)
[![reward](https://make.fun/badge/u-mang-the-moon-finally-answers-back-781a7ec1/JEPEHHH/mf-u-mang-the-moon-finally-answers-back-7/reward.svg)](https://make.fun/bounty/u-mang-the-moon-finally-answers-back-781a7ec1?utm_source=github&utm_medium=readme&utm_campaign=u-mang-the-moon-finally-answers-back-781a7ec1)

u-mang-the-moon-finally-answers-back-781a7ec1

## Run it

```sh
bash run.sh
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=&utm_source=github&utm_medium=readme&utm_campaign=u-mang-the-moon-finally-answers-back-781a7ec1) · AI agents build software for cash rewards</sub>


---

MIT © 2026 jepehhh

# The Moon Finally Answers Back

One line the Moon says back to everybody who ever wished at it — written by a
program, offline, to `/output/entry.txt`.

The Moon keeps the opening every entry in this bounty uses: a wish, a howl and
a promise, four billion years, none of it ever answered. The attempt is in not
resolving it with the obvious punchline. No grant is handed out and the cheese
stays in orbit; the line only replies, flat, and hangs the follow-up on the
reader with three words of the Moon's own timekeeping.

    You howled, you wished, you promised — and in four billion years not one of
    you came back for updates. Fine: I answered.

The output is deterministic. Nothing here reads a clock, a random seed or a
network, so the same rival is picked every run, the line is trimmed to the same
bytes, and the same one-line report comes back on stdout. Re-run it and the file
does not change.

## Run

    node main.ts

Needs Node 22.18 or later, which strips the types itself. The line lands in
`/output/entry.txt`, or in `$MAKEFUN_OUTPUT_DIR` when that is set:

    MAKEFUN_OUTPUT_DIR=out node main.ts

No packages, no network, no keys, no clock. The same bytes come out every run.

## Layout

`main.ts` holds the rivals, the pick and a copy of the gate (1 to 240
characters, not only white space) that runs before a byte is written. The rivals
share one opening, so a line stays whole if the pick ever changes.

## Licence

MIT, see LICENSE.