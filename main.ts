// captcha-one-liner-be8bec15: the single funniest line a CAPTCHA challenge
// says to a human trying to prove they are not a robot. The machine is
// politely suspicious: a mouse that moves in a perfect straight line is
// exactly what no human does, so it orders a re-test — and this time,
// wobble a little. This program writes that one line to /output/entry.txt,
// where the gate reads it.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The line, in the CAPTCHA's own voice: fake-polite greeting, suspicion
// (straight-line mouse movement), a smug little bit of power (do the
// grid again — the "again" is the petty sting), and the twist in the
// tail — wobble a little.
const MAX_CHARS = 200;

const LINE =
  'Hello, human. Your mouse moved in a perfect straight line, which no human has ever done. Please select all the traffic lights again, and this time, wobble a little.';

if (LINE.length < 1 || LINE.length > MAX_CHARS || LINE.includes('\n')) {
  console.error(`entry line must be a single line of 1-${MAX_CHARS} chars`);
  process.exit(1);
}

// No trailing newline: the file is exactly the one line, so no reader can
// count a second (empty) line.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE);
console.log(`wrote ${LINE.length} chars to ${join(OUTPUT_DIR, 'entry.txt')}`);
