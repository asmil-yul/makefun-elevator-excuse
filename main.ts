// The funniest one-line excuse an elevator gave for stopping
// between floors, in at most 160 characters.
//
// The brief wants the elevator itself speaking in the first
// person, with one concrete petty grudge and a punchline that
// lands in the back half. Generic "I needed a break" lines lose.
//
// Variants weighed: refusing floor 13 out of superstition (too
// obvious), hiding from the man who presses the close button
// eleven times (good, but the button gag is well worn), sulking
// because the freight lift gets the piano jobs (specific, but
// the punchline arrives early), and this one. A kid who licks
// every button is a concrete, slightly gross image only this
// elevator would confess to, and the refusal to taste like
// grape candy all the way to floor 9 lands late, as the
// machine's petty dignity rather than a comedian's setup.
// The dignity is the joke: a lift with standards, stranded
// on principle between floors until the flavour fades.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I halted between floors because the kid from 4 licked every button again, and I refuse to taste like grape candy to floor 9.";

// The gate: exactly one line, 1 to 160 characters, not only
// white space, no quotation marks around the whole line.
function validate(entry: string): void {
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  if (entry.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (entry.length < 1 || entry.length > 160) {
    throw new Error(`entry is ${entry.length} chars; the limit is 160`);
  }
  if (entry.startsWith('"') && entry.endsWith('"')) {
    throw new Error("entry must not be wrapped in quotation marks");
  }
}

validate(ENTRY);

// Write wherever the harness points us, from any working directory.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");

console.log(ENTRY);
console.log(`(${ENTRY.length} chars, grape candy absolutely declined, floor 9 can wait)`);
