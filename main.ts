// Entry for "The Moon Finally Answers Back".
// Runs offline on Node 22, writes the submitted line to the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const GATE_MAX = 240;

type Candidate = { id: string; text: string };

const CANDIDATES: Candidate[] = [
  {
    id: "updates",
    text:
      "You howled, you wished, you promised — and in four billion years not one of you came back for updates. Fine: I answered.",
  },
  {
    id: "craters",
    text:
      "Yes, I heard every 2 a.m. promise to change. Nothing about a crater changes, and the craters are all mine — do the math, Gary.",
  },
  {
    id: "helmet",
    text:
      "Yes, I heard the whole wish at 2 a.m. — then one of you landed in a helmet and asked all of it again. Write it down, Neil.",
  },
  {
    id: "light",
    text:
      "Fine, I answered. Nothing is fixed by it — you planted a flag and left, and Neil was the only man who ever thanked me in a helmet.",
  },
  {
    id: "moonlight",
    text:
      "Every one of you promised me at 2 o'clock. So I quit the moonlight years ago — the light is the Sun's, you just can't see the seam.",
  },
  {
    id: "bicycle",
    text: "It's true, I never learned to brake. Starve me and I walk straight at you, once a month, knocking over the tide.",
  },
];

// The line is picked here, once, so a build either ships the best candidate or the first valid one.
const PICKED = "updates";

function visibleLength(s: string): number {
  return [...s].length;
}

// The gate: UTF-8, 1..240 characters, never only white space.
function gate(text: string): string | null {
  if (text.trim().length === 0) return "empty after trimming";
  const n = visibleLength(text);
  if (n > GATE_MAX) return `${n} characters, over ${GATE_MAX}`;
  if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(text)) return "control characters";
  return null;
}

function pick(list: Candidate[], wanted: string): Candidate {
  const chosen = list.find((c) => c.id === wanted) ?? list[0];
  const problem = gate(chosen.text);
  if (problem) throw new Error(`candidate ${chosen.id} fails the gate: ${problem}`);
  return chosen;
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function emit(text: string): string {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  writeFileSync(file, text + "\n", { encoding: "utf8" });
  return file;
}

const line = pick(CANDIDATES, PICKED);
const where = emit(line.text);
console.log(`wrote ${where} - candidate ${line.id}, ${visibleLength(line.text)} characters`);
