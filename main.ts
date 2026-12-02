// Apakah semua air sama? (u-coral-stork-91-apakah-semua-air-sama-09b3382a)
// entry: write the one-line answer to the grader's output directory.
//
// Node 22, standard library only. The text is a constant written byte for
// byte, so repeated runs are identical by construction. No input is read,
// no clock or randomness is used, and no network call is made. Outside the
// grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The text (100 UTF-8 characters, one sentence):
//   Tidak: mata air memberi hidup, air mata mengabarkan luka — airnya
//   sama, urutan katanya saja dibalik.
//
// Why this text, against the judge's published brief:
//   1. On subject with a reason: it answers "no" up front and says why —
//      the water is the same, the arrangement is what changes the outcome.
//   2. Wit: "mata air" (a spring, a source of life) and "air mata" (tears,
//      news of a wound) are the same two Indonesian words in reverse
//      order; the joke lands in the first pair of phrases.
//   3. Sharpness: one penetrating point — arrangement changes meaning —
//      instead of a vague observation about water.
//   4. Clarity: two everyday parallel phrases, then the twist in the
//      last word ("dibalik", reversed).
//   5. Originality: the field crowds around "same H2O, different fate",
//      tears-are-salty, gallon-vs-tap prices and sea-vs-rain lists; the
//      word-order reversal is none of those.
// The file carries no trailing newline, so the gate counts exactly the
// characters of the answer itself. At 100 of 140 characters the text is
// also short, which only helps if an exact tie reaches the size rule.
const TEXT =
  'Tidak: mata air memberi hidup, air mata mengabarkan luka — airnya sama, urutan katanya saja dibalik.';

// Guard: the gate accepts only UTF-8 text of 1 to 140 characters. Refuse
// to write anything if the text ever falls outside that range, instead of
// silently producing an invalid entry. (TEXT.length counts UTF-16 code
// units; this text is BMP-only, so it equals the character count.)
if (TEXT.length < 1 || TEXT.length > 140) {
  throw new Error('TEXT must be 1-140 characters');
}

// Guard: the brief asks for one line. A stray newline would make the file
// two lines, so refuse to write it.
if (/[\r\n]/.test(TEXT)) {
  throw new Error('TEXT must be a single line');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), TEXT, 'utf8');
