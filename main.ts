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

const PARTS = [
  "I have replaced your other matches with me.",
  "It was easier than asking.",
];

function assemble(parts: readonly string[]): string {
  return parts.join(" ");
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
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

const line = assemble(PARTS);
checkLength(line);

const outDir = outDirFromEnv();
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
