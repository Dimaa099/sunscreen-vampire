// Sell Sunscreen to a Vampire — make.fun entry
// Writes the single-line pitch to /output/entry.txt and validates the
// competition gate before writing: UTF-8 text, 1-199 characters,
// a single line, not only whitespace. Node stdlib only, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "You're a vampire — immortal, not fireproof — and your daughter's school play starts at 2pm. SPF 100: front row, not a pile of ash.";

const OUTPUT = "/output/entry.txt";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

if (LINE.length < 1 || LINE.length > 199) {
  fail(`line is ${LINE.length} characters, must be 1-199`);
}
if (LINE.trim().length === 0) {
  fail("line is only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  fail("line must be a single line");
}

mkdirSync(dirname(OUTPUT), { recursive: true });
writeFileSync(OUTPUT, LINE, "utf8");
console.log(`wrote ${LINE.length} characters to ${OUTPUT}`);
