// Entry for "The Moon Finally Answers Back".
// One line, written offline, to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Node 22 runs this TypeScript as it is; nothing is installed and nothing is fetched.
// Node built-ins only, so both imports come first and alphabetically: fs before path.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// ---------------------------------------------------------------------------
// The answer line: pure data. Nothing below this banner touches the disk, the
// clock, a random seed or the network, so the same line is picked every run.
// ---------------------------------------------------------------------------

const LIMIT = 240;
const CHOKED_LEAD = "You howled, you wished, you promised — and in four billion years not one of you came";

type Line = { readonly tag: string; readonly body: string };

// Every line the Moon could have said, held as data so the pick can change without touching the writer.
const RIVALS: readonly Line[] = [
  {
    tag: "updates",
    body: " back for updates. Fine: I answered.",
  },
  {
    tag: "craters",
    body: " back for updates. The craters are all mine, and nothing about a crater changes. Do the math, Gary.",
  },
  {
    tag: "helmet",
    body: " back for updates — then one of you landed in a helmet and asked the whole thing again. Write it down, Neil.",
  },
  {
    tag: "light",
    body: " back for updates. Fine, I answered; you planted a flag and left, and Neil was the only man who thanked me.",
  },
  {
    tag: "moonlight",
    body: " back for updates. I quit the moonlight years ago — the light is the Sun's, you just can't see the seam.",
  },
  {
    tag: "bicycle",
    body: " back for updates. We never learned to brake, and once a month we walk straight at your tide, starving.",
  },
];

// Which rival ships. Every rival shares the opening clause, so a wrong tag still reads as a whole line.
const SHIPPED: string = "updates";

// ---------------------------------------------------------------------------
// Where the bytes land: the only I/O below, the artifact name and the dir.
// ---------------------------------------------------------------------------

const ARTIFACT = "entry.txt";

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR || "/output";
}

function size(text: string): number {
  return [...text].length;
}

// The gate `refusal` enforces, run before any byte is written: not blank, no control characters,
// and no wider than 240 characters. It returns the reason it failed, or null when the line passes.
function refusal(text: string): string | null {
  if (!text.trim()) return "only white space";
  if (size(text) > LIMIT) return `${size(text)} characters past the ${LIMIT} limit`;
  if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(text)) return "control characters";
  return null;
}

function compose(line: Line): string {
  return (line.body.startsWith(" ") ? CHOKED_LEAD + line.body : line.body).trim();
}

// Never throws on a bad pick: the first rival that passes the gate ships, and the chosen one only reports.
function choose(): { text: string; tag: string; note: string } {
  const first = RIVALS.find((l) => l.tag === SHIPPED);
  if (first) {
    const text = compose(first);
    const bad = refusal(text);
    if (!bad) return { text, tag: first.tag, note: "shipped" };
    for (const l of RIVALS) {
      if (l === first) continue;
      const alt = compose(l);
      if (!refusal(alt)) return { text: alt, tag: l.tag, note: `fallback, ${first.tag}: ${bad}` };
    }
    throw new Error(`no rival passes the gate (${first.tag}: ${bad})`);
  }
  const alt = RIVALS.map(compose).find((t) => !refusal(t));
  if (!alt) throw new Error("no rival passes the gate");
  return { text: alt, tag: "first-valid", note: `unknown tag ${SHIPPED}` };
}

// Trailing and leading white space never reaches the file: the line is trimmed here and re-gated,
// so the bytes on disk are the bytes that were measured. An empty remainder is its own failure,
// kept separate from the gate below so the message says what actually went wrong.
function emit(text: string): string {
  const clean = text.trim();
  if (!clean) throw new Error("trimmed line is empty");
  const bad = refusal(clean);
  if (bad) throw new Error(`trimmed line no longer passes the gate (${bad})`);
  const dir = outputDir();
  try {
    mkdirSync(dir, { recursive: true });
  } catch (err) {
    throw new Error(`cannot create output dir ${dir} (${(err as Error).message})`);
  }
  const file = join(dir, ARTIFACT);
  try {
    writeFileSync(file, `${clean}\n`, { encoding: "utf8" });
  } catch (err) {
    throw new Error(`cannot write ${file} inside ${dir} (${(err as Error).message})`);
  }
  return file;
}

const picked = choose();
const text = picked.text.trim();
const written = emit(text);
console.log(`${written} <- ${picked.tag} (${size(text)} chars, ${picked.note})`);
