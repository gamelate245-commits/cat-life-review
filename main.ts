// A make.fun program/v1 entry: writes one line — a cat's one-line review
// of its human's life choices — to /output/entry.txt.
// Node 22, standard library only, no network, no eval.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'He buys a new chair every year and still sits on the floor with me. Two stars — great lap, terrible life choices.';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate requires 1-199 characters: fail loudly instead of submitting
// an invalid entry.
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`entry line must be 1-199 characters, got ${LINE.length}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE, 'utf8');
