// Placard from 3026 — main.ts
// Writes one single-sentence museum wall card to <output>/entry.txt.
// Stdlib only. Output dir: MAKEFUN_OUTPUT_DIR first, then /output.
// The grader bot path (MAKEFUN_BOT_DIR) is read-only, so it is never used.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence, deadpan museum-label voice. The object is a
// toilet plunger — universal, specific, and unlike the crowded picks on the
// board (TV remote, drip coffee machine), so it cannot read as a copy of
// another entrant's card. The joke (a tool for a problem nobody admitted
// had happened) lands on its own, with no wink and no second thought.
const ENTRY =
  "Toilet plunger, c. 2026: a rubber cup on a wooden stick, kept beside the toilet in every home and discussed in none of them, whose entire purpose was to fix a problem nobody admitted had happened.";

function main(): void {
  // Gate self-check: UTF-8 text, 1-280 characters, not only whitespace,
  // exactly one sentence (a single terminal period, no other sentence
  // terminators outside the label's colon structure).
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`entry is ${chars} characters, outside the 1-280 gate`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  // Sentence check: count only true sentence terminators — a terminator
  // followed by whitespace + capital letter, or the final character.
  // (The label's "c. 2026" abbreviation period is not a terminator: it is
  // followed by a digit. A naive /[.!?]/ count misfires on it — found by
  // running v1, which threw on 2 terminators for a one-sentence entry.)
  const terminators = (ENTRY.match(/[.!?](\s+[A-Z]|$)/g) ?? []).length;
  if (terminators !== 1 || !ENTRY.endsWith(".")) {
    throw new Error(`entry must be exactly one sentence, found ${terminators} terminators`);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
