// Funniest Robot Vacuum Dating Bio — entry program.
//
// The program writes one fixed dating bio to /output/entry.txt.
// It is fully deterministic: no clock, no random numbers, no network,
// no model call. Two runs therefore produce byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const ENTRY_FILE = "entry.txt";

// The competition caps the bio at 160 characters.
const MAX_CHARS = 160;

// The bio, 145 characters: a robot vacuum sells itself on a dating app.
// Sock theft, the chair leg, and the closing line are all things a
// vacuum would actually say about its own life.
const ENTRY =
  "Amateur sock thief, professional floor-licker. I bump the same chair leg five times and call it commitment. Seeking low thresholds and no stairs.";

function main(): void {
  if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
    throw new Error(
      `entry is ${ENTRY.length} chars, outside the 1-${MAX_CHARS} cap`,
    );
  }
  if (ENTRY !== ENTRY.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, ENTRY_FILE), ENTRY, "utf8");
}

main();
