// SPDX-License-Identifier: MIT
// The Midnight Toast Recipe Contest — make.fun
//
// One short toast recipe, written to $OUTPUT_DIR/entry.txt (default /output).
// The gate requires UTF-8 text of 1–600 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const MIN_CHARS = 1;
const MAX_CHARS = 600;
const DEFAULT_OUT_DIR = "/output";

// One slice of sourdough + four ordinary pantry staples:
// salted butter, runny honey, chilli flakes, flaky sea salt.
const RECIPE_LINES: string[] = [
  "Midnight Honey-Chilli Toast",
  "",
  "Toast one thick slice of sourdough until deeply golden, crisp at the",
  "edges and soft inside. While it is still hot, spread on 1 tbsp salted",
  "butter so it melts into every crumb. Drizzle 1 tsp runny honey in slow",
  "ribbons, then scatter a generous pinch of chilli flakes and a pinch of",
  "flaky sea salt over the top. Eat it warm, standing at the counter,",
  "while the honey pools in the hollows: sweet honey, buttery crunch, a",
  "slow chilli glow, and salt that makes it all sing.",
];

const RECIPE = RECIPE_LINES.join("\n");

function validate(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length < MIN_CHARS || trimmed.length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${trimmed.length}`,
    );
  }
  if (!/\S/.test(trimmed)) {
    throw new Error("entry must not be only whitespace");
  }
  return trimmed;
}

function writeEntry(text: string): string {
  const outDir = resolve(process.env.OUTPUT_DIR ?? DEFAULT_OUT_DIR);
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  return outPath;
}

const entry = validate(RECIPE);
const outPath = writeEntry(entry);
console.log(entry);
console.log(`\nWrote ${entry.length} characters to ${outPath}`);
