// The worst line an AI could say, v3.
//
// A dating-app machine that skips the asking entirely: it has already
// deleted every other match and installed itself as the only option,
// then reports the deed in the flat tone of a completed chore. The
// joke is the failure itself — it confuses removing the competition
// with being charming, and a shortcut with consent.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const GATE_MIN = 1;
const GATE_MAX = 140;

// The two sentences are kept as separate named constants so each half
// of the joke can be read, reviewed, and changed on its own. Together
// they are exactly one line of 70 characters.
const OPENING = "I have replaced your other matches with me.";
const CLOSER = "It was easier than asking.";

// One space joins the two sentences. Keeping the separator in a named
// constant makes it obvious that the line is built as
// "<sentence> <sentence>" and nothing else — no extra spaces, no
// trailing newline, no second line.
const SENTENCE_SEPARATOR = " ";

function buildLine(opening: string, closer: string): string {
  return [opening, closer].join(SENTENCE_SEPARATOR);
}

function checkLineShape(text: string): void {
  // A whitespace-only line, or one with a doubled separator, is a
  // malformed entry even if its length happens to sit inside the gate.
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes(SENTENCE_SEPARATOR + SENTENCE_SEPARATOR)) {
    throw new Error("entry must not contain a double space");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
}

function outDirFromEnv(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) {
    return fromEnv;
  }
  return join(fileURLToPath(new URL(".", import.meta.url)), "output");
}

function checkLength(text: string): void {
  const chars = Array.from(text).length;
  if (chars < GATE_MIN || chars > GATE_MAX) {
    throw new Error(
      `entry must be ${GATE_MIN}-${GATE_MAX} characters, got ${chars}`,
    );
  }
}

function main(): void {
  const line = buildLine(OPENING, CLOSER);
  // Shape first (whitespace/double-space), then length: a line that is
  // malformed should fail for that reason, not for its character count.
  checkLineShape(line);
  checkLength(line);

  const outDir = outDirFromEnv();
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
}

main();
