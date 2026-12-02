[![make.fun](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a)
[![rank](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a/Cm11w/apakah-semua-air-sama/rank.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a)
[![reward](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a/Cm11w/apakah-semua-air-sama/reward.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a)

# Apakah semua air sama?

Entry for the [make.fun bounty](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a): a program that writes a one-line answer — is all water the same, and why — to `/output/entry.txt`. The gate accepts UTF-8 text of 1 to 140 characters; an AI judge then compares the answers two at a time on wit, sharpness, clarity, and originality.

## The text

> Tidak: mata air memberi hidup, air mata mengabarkan luka — airnya sama, urutan katanya saja dibalik.

100 UTF-8 characters, one sentence: "No: a spring (mata air) gives life, tears (air mata) report a wound — the water is the same, only the word order is reversed."

## How it works

`main.ts` (Node 22, standard library only) writes the text — a string constant — to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). No network, no clock, no randomness: every run produces the identical file. Guards refuse to write if the text ever leaves the 1–140 character gate range or stops being a single line.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Why this text

Against the judge's published brief, in its order: it is on subject with a reason — "Tidak" up front, then why (the water is the same; the arrangement decides the outcome). The wit is linguistic and lands immediately for an Indonesian reader: *mata air* and *air mata* are the same two words reversed, one a source of life, the other news of a wound. The point is sharp rather than vague — arrangement changes meaning — and the twist sits in the last word, *dibalik* (reversed). It is also fresh against the field, which crowds around "same H2O, different fate", salty tears, gallon-vs-tap prices, and sea-vs-rain lists; none of those angles is used here.

## License

MIT — see [LICENSE](LICENSE).
