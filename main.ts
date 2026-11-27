// Entry for "The Moon Finally Answers Back".
// Runs offline on Node 22, writes the submitted line to the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Text = { text: string; note: string };

const MOON_LINE: Text = {
  text:
    "You howled, you wished, you promised — and in four billion years not one of you came back for updates. Fine: I answered.",
  note: "counts nothing fixed, hands the follow-up back to the reader",
};

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function emit(t: Text): string {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  writeFileSync(file, t.text + "\n", { encoding: "utf8" });
  return file;
}

const where = emit(MOON_LINE);
console.log(`wrote ${where} (${where.length}) - ${MOON_LINE.note}`);
