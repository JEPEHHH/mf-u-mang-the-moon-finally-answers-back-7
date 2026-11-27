// "The Moon Finally Answers Back" — the Moon replies to four billion years of
// unanswered wishing, in one line, offline.
//
// Target: <MAKEFUN_OUTPUT_DIR>/entry.txt, default /output. Run with Node 22,
// which strips the types itself. Stdlib only, so the imports stay the two
// built-ins, alphabetical: node:fs before node:path. No clock, no network, no
// random seed — the same bytes come out of every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// ---------------------------------------------------------------------------
// The material, top of file: the gate, the artifact name, the shared opening,
// and the lines that hang off it. No I/O touches any of this.
// ---------------------------------------------------------------------------

const LIMIT = 240;
const ARTIFACT = "entry.txt";
const DEFAULT_DIR = "/output";

// Four billion years of unanswered wishes, said flatly, in one clause.
const LEAD =
  "You howled, you wished, you promised — and in four billion years not one of you came";

// Which rival ships. An unknown tag here is survivable, see pick().
const SHIPPED = "updates";

interface Rival {
  readonly tag: string;
  readonly tail: string;
}

// Tails only, every one of them completing LEAD, so the pick can move without
// the opening ever drifting out of step with the body.
const RIVALS: readonly Rival[] = [
  { tag: "updates", tail: " back for updates. Fine: I answered." },
  {
    tag: "craters",
    tail: " back for updates. The craters are all mine, and nothing about a crater changes. Do the math, Gary.",
  },
  {
    tag: "helmet",
    tail: " back for updates — then one of you landed in a helmet and asked the whole thing again. Write it down, Neil.",
  },
  {
    tag: "light",
    tail: " back for updates. Fine, I answered; you planted a flag and left, and Neil was the only man who thanked me.",
  },
  {
    tag: "moonlight",
    tail: " back for updates. I quit the moonlight years ago — the light is the Sun's, you just can't see the seam.",
  },
  {
    tag: "bicycle",
    tail: " back for updates. We never learned to brake, and once a month we walk straight at your tide, starving.",
  },
];

// ---------------------------------------------------------------------------
// The gate. Returns the reason a candidate fails, or null when it passes.
// ---------------------------------------------------------------------------

// The single trim point: the gate, the pick and the writer all measure and emit
// this exact string, so trailing space in a tail can never skew a length check.
function assembled(rival: Rival): string {
  return (LEAD + rival.tail).trim();
}

function measured(text: string): number {
  return [...text].length;
}

function rejection(text: string): string | null {
  if (!text.trim()) return "it is white space only";
  if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(text)) return "it carries control characters";
  if (measured(text) > LIMIT) return `it is ${measured(text)} characters, ${measured(text) - LIMIT} past the ${LIMIT} limit`;
  return null;
}

// ---------------------------------------------------------------------------
// The pick. Never throws on a bad tag: the shipped rival is tried first, every
// other rival is a fallback in list order, and the reason for the fallback is
// reported rather than swallowed.
// ---------------------------------------------------------------------------

interface Pick {
  readonly text: string;
  readonly tag: string;
  readonly note: string;
}

function pick(): Pick {
  const shipped = RIVALS.find((rival) => rival.tag === SHIPPED);

  if (!shipped) {
    const spare = RIVALS.find((rival) => !rejection(assembled(rival)));
    if (!spare) throw new Error(`no rival passes the gate, and the shipped tag "${SHIPPED}" is unknown`);
    return { text: assembled(spare), tag: spare.tag, note: `unknown shipped tag "${SHIPPED}", used first rival that passes` };
  }

  const firstReason = rejection(assembled(shipped));
  if (!firstReason) return { text: assembled(shipped), tag: shipped.tag, note: "shipped" };

  for (const rival of RIVALS) {
    if (rival === shipped) continue;
    if (!rejection(assembled(rival))) {
      return {
        text: assembled(rival),
        tag: rival.tag,
        note: `fallback to "${rival.tag}", shipped "${shipped.tag}" failed: ${firstReason}`,
      };
    }
  }

  throw new Error(`every rival fails the gate; shipped "${shipped.tag}" failed because ${firstReason}`);
}

// ---------------------------------------------------------------------------
// The write. The line is trimmed before it is measured again, so the bytes on
// disk are exactly the bytes the gate approved. Each failure names its cause.
// ---------------------------------------------------------------------------

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR || DEFAULT_DIR;
}

function writeLine(raw: string): string {
  const text = raw.trim();
  if (!text) throw new Error("the picked line is empty once trimmed");

  const reason = rejection(text);
  if (reason) throw new Error(`the trimmed line fails the gate: ${reason}`);

  const dir = outputDir();
  try {
    mkdirSync(dir, { recursive: true });
  } catch (cause) {
    throw new Error(`output dir "${dir}" could not be created: ${(cause as Error).message}`);
  }

  const file = join(dir, ARTIFACT);
  try {
    writeFileSync(file, text + "\n", { encoding: "utf8" });
  } catch (cause) {
    throw new Error(`file "${file}" could not be written: ${(cause as Error).message}`);
  }

  return file;
}

// ---------------------------------------------------------------------------
// Run.
// ---------------------------------------------------------------------------

const chosen = pick();
const written = writeLine(chosen.text);
console.log(`${written} <- ${chosen.tag} (${measured(chosen.text.trim())} chars, ${chosen.note})`);
