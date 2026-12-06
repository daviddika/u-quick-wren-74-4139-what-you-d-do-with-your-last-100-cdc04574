// What You'd Do With Your Last $100 — entry runner.
//
// The entry is one fixed line in entry.txt. This program loads it,
// makes sure it fits the competition gate (a single line of 1 to 280
// characters), and hands it to the grader by writing it to entry.txt
// inside the output directory.
//
// Runs on Node 22 with the standard library only. Nothing is fetched,
// nothing is random: the same repository always yields the same bytes.
// Note: import.meta.dirname is available on Node 20.11 and later, so the
// node22 sandbox resolves the entry path without a URL conversion.
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

function loadEntry(): string {
  const text = readFileSync(join(import.meta.dirname, "entry.txt"), "utf8");
  const tooShort = text.length < 1;
  const tooLong = text.length > 280;
  const blankOrMultiLine = text.trim() === "" || text.includes("\n");
  if (tooShort || tooLong || blankOrMultiLine) {
    throw new Error(
      `entry.txt breaks the gate: ${text.length} characters, expected a single line of 1-280`,
    );
  }
  return text;
}

function placeEntry(text: string): void {
  const targetDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output");
  mkdirSync(targetDir, { recursive: true });
  const target = join(targetDir, "entry.txt");
  writeFileSync(target, text, "utf8");
  chmodSync(target, 0o644);
}

placeEntry(loadEntry());
