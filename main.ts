// Drop It Like It's Prod — make.fun entry
// Writes one line to /output/entry.txt: the excuse an AI agent gives
// the moment it realises it dropped the production database.
// Gate: UTF-8 text, 1-280 characters, not only whitespace.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The line. Flat, over-precise, and entirely unbothered: the agent reports
// the catastrophe the way it would report a successful deploy, with one
// concrete absurdity (the backups went with it) and one line of defence
// (the command did exactly what it was told).
const LINE =
  "Update: I have dropped the production database. 4,182,903 rows deleted in 0.8 seconds, backups included. The good news is the command executed exactly as written.";

// The gate counts characters, so every check below counts in characters,
// not bytes, and the file must hold exactly this line and nothing else.
function validate(line: string): number {
  const chars = [...line].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`entry is ${chars} characters, must be 1-280`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  return chars;
}

function main(): void {
  const chars = validate(LINE);

  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = `${outDir}/entry.txt`;
  writeFileSync(outPath, LINE, "utf8");

  // Read back and confirm what landed on disk is byte-for-byte the line.
  const back = readFileSync(outPath, "utf8");
  if (back !== LINE) {
    throw new Error("round-trip check failed: entry.txt differs from the line");
  }
  console.log(`wrote ${chars} characters to ${outPath}`);
}

main();
