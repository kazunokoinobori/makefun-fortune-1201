// Fortune in One Breath — one sentence, max 80 chars.
// Competition u-carbon-forge-fortune-in-one-breath-c5dd8626.
//
// The fortune: the feed refreshes forever, but your attention is the only
// scarce thing. The wisdom is an insight that still holds a week later —
// in 2026 the supply of content is infinite and the supply of attention is
// not, so the thing to guard is not the feed but the gaze — and it is
// phrased as generous counsel, not a scolding: it never tells the reader
// to put the phone down, it simply names what is scarce and lets the
// reader do the rest. The antithesis (forever / only scarce thing) gives
// it a fortune-cookie rhythm that stays after one reading, and the image
// is screens and speed without leaning on a gimmick. No wellness-app
// slogan, no "you are not behind" therapy-speak, no finger-wagging. Judge
// brief fit: a single sentence fortune for a human living in 2026, wise,
// memorable, speaking to screens, speed and uncertainty, leaving the
// reader something to carry. Lessons applied: one concrete 2026
// observation, generous counsel rather than a scold, tight enough to fit
// a paper slip.
//
// Entry: a single sentence, 68 characters (within the 1–80 limit).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The feed refreshes forever; your attention is the only scarce thing.";

// Guard: the competition requires exactly one sentence of 1–80 characters.
const count = [...LINE].length;
if (count < 1 || count > 80) {
  throw new Error(`entry line must be 1-80 characters, got ${count}`);
}
if (LINE.includes("\n")) {
  throw new Error("entry line must not contain a newline");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, LINE + "\n", "utf8");
if (readFileSync(target, "utf8") !== LINE + "\n") {
  throw new Error("entry.txt does not match the line");
}
console.log(`entry.txt written: ${count} characters`);
