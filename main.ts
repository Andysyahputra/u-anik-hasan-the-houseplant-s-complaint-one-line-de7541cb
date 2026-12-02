// The Houseplant's Complaint, One Line
// Writes the houseplant's one-line text message to /output/entry.txt.
//
// Entry text (exact):
// Day 7 without water: I'm growing toward the toilet. If you wanted a dog, you could've said so.

import {
  openSync,
  writeSync,
  closeSync,
  chmodSync,
  existsSync,
} from "node:fs";

const ENTRY_TEXT =
  "Day 7 without water: I'm growing toward the toilet. If you wanted a dog, you could've said so.";
const OUTPUT_PATH = "/output/entry.txt";

// Guard: never write an empty or whitespace-only entry.
if (ENTRY_TEXT.trim().length === 0) {
  throw new Error("Refusing to write an empty entry text");
}

// Guard: /output must exist (it is read-only there; do not create/remove it).
if (!existsSync("/output")) {
  throw new Error("/output directory is missing; cannot write entry.txt");
}

// Write directly to /output/entry.txt (open + write + close in place),
// explicitly UTF-8, with no trailing newline. No temp file + rename.
const fd = openSync(OUTPUT_PATH, "w");
try {
  writeSync(fd, ENTRY_TEXT, null, "utf8");
} finally {
  closeSync(fd);
}
chmodSync(OUTPUT_PATH, 0o644);
