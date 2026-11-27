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
