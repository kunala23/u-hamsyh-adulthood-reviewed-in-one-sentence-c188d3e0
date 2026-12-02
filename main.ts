// Adulthood, Reviewed in One Sentence — make.fun entry.
// Writes one single-line product review of being an adult to /output/entry.txt.
// The review is a fixed, hand-written sentence: no network, no randomness, no
// input files. It is checked against the competition gate before it is written:
// one line, 1-160 characters, at most 25 words, plain UTF-8 text.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "One star: adulthood is just paying bills, doing laundry, and dreading Sunday evenings, forever, with no refund policy.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function validate(text: string): void {
  if (text.length === 0 || text.length > 160) {
    throw new Error(`entry must be 1-160 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const words = text.trim().split(/\s+/).length;
  if (words > 25) {
    throw new Error(`entry must be at most 25 words, got ${words}`);
  }
}

validate(REVIEW);
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, REVIEW, "utf8");
console.log(`wrote ${REVIEW.length} characters to ${OUTPUT_FILE}`);
