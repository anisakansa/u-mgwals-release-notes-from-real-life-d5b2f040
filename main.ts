// Release Notes From Real Life — make.fun entry
// (u-mgwals-release-notes-from-real-life-d5b2f040).
//
// One brutally honest changelog line for an everyday habit: the diet whose
// start date keeps sliding from one Monday to the next. The version number
// and invented bug ID are changelog furniture; the joke is that 47 Mondays
// have shipped and not one of them ever installed.
//
// The program is fully deterministic: the line is a fixed constant, there
// is no clock, no randomness, no network and no input. Every run writes
// exactly the same bytes.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry, v3 (final): tightened the ending from "none installed" to
// "0 installed" — flatter, more changelog-like, and shorter, which also
// helps the exact-tie break (smaller text wins). Punchline last.
const ENTRY =
  "v3.0.0 [BUG-1147] - Diet start date moved from Monday to Monday. 47 Mondays shipped; 0 installed.";

// The gate, enforced here before anything is written: the entry must be
// UTF-8 text of 1 to 160 characters, not only white space.
if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error("entry breaks the 1-160 character gate");
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be only white space");
}
if (!/^[\x20-\x7e]+$/.test(ENTRY)) {
  throw new Error("entry must be plain printable ASCII");
}

// Write to entry.txt under MAKEFUN_OUTPUT_DIR (default /output). Never a
// cwd-relative output/ folder: the grader runs with a read-only cwd, so a
// relative write fails with EROFS.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, ENTRY, "utf8");

// Read the file back and confirm the bytes on disk are exactly the entry.
const written = readFileSync(outFile, "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match the entry");
}
