// Funniest Late Excuse: One Sentence, Judged
// u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c
//
// Writes a single-sentence excuse for arriving late to a meeting to
// <output>/entry.txt. The joke escalates a mundane GPS reroute into an
// absurd medieval knighting, with the twist landing on the last words.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence, 142 characters, no links, no wasted setup.
const ENTRY =
  "Sorry I'm late — my GPS rerouted me through a medieval reenactment, and they wouldn't let me leave until a man named Gary knighted me with a pool noodle.";

function main(): void {
  const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  void inputDir; // This task ships no input data; the entry is self-contained.

  const text = ENTRY.trim();

  // Gate check, mirroring the competition's own gate: 1-199 UTF-8 chars.
  const length = [...text].length;
  if (length < 1 || length > 199) {
    throw new Error(`entry is ${length} characters, must be 1-199`);
  }
  if (!text.trim()) {
    throw new Error("entry must not be only whitespace");
  }

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
}

main();
