// Adulthood, Reviewed in One Sentence — make.fun entry.
// Writes one single-line product review of being an adult to /output/entry.txt.
// The review is a fixed, hand-written sentence: no network, no randomness, no
// input files. It is built from its parts by buildReview() and checked against
// the competition gate before it is written: one line, 1-160 characters, at
// most 25 words, plain UTF-8 text.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 160;
const MAX_WORDS = 25;
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// The review's parts, kept separate so the sentence stays readable and any
// future tweak touches one fragment, never the gate logic.
const STAR_RATING = "One star";
const BODY_PARTS = [
  "adulthood is just paying bills,",
  "doing laundry,",
  "and dreading Sunday evenings,",
  "forever,",
  "with no refund policy.",
];

function buildReview(): string {
  return `${STAR_RATING}: ${BODY_PARTS.join(" ")}`;
}

function countWords(text: string): number {
  return text.trim().split(/\s+/).length;
}

function validate(text: string): void {
  if (text.length === 0 || text.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const words = countWords(text);
  if (words > MAX_WORDS) {
    throw new Error(`entry must be at most ${MAX_WORDS} words, got ${words}`);
  }
}

// Gate self-check: re-verifies the built sentence against the competition
// gate numbers independently of validate() and reports the counts, so a bad
// edit to the sentence fails loudly before anything is written.
function gateSelfCheck(text: string): { chars: number; words: number } {
  const chars = text.length;
  const words = countWords(text);
  const singleLine = !text.includes("\n") && !text.includes("\r");
  if (chars < 1 || chars > MAX_CHARS || words > MAX_WORDS || !singleLine) {
    throw new Error(
      `gate self-check failed: ${chars} chars, ${words} words, singleLine=${singleLine}`,
    );
  }
  return { chars, words };
}

const REVIEW = buildReview();
validate(REVIEW);
const { chars, words } = gateSelfCheck(REVIEW);
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, REVIEW, "utf8");
// Read the file back and confirm it is byte-identical to the reviewed
// sentence: a partial or altered write must fail the run, not ship.
const written = readFileSync(OUTPUT_FILE, "utf8");
if (written !== REVIEW) {
  throw new Error("read-back mismatch: entry.txt differs from the review");
}
console.log(
  `wrote ${chars} characters (${words} words) to ${OUTPUT_FILE}`,
);
