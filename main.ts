// Why Every Variable Is Now data2: The One-Liner
// make.fun bounty u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff
//
// Writes the entry one-liner to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). The output directory is expected to exist;
// this program never deletes or recreates it.

import { writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I renamed every variable to data2: user became an admin, total became a subtotal, and data2 is the only name here that has never lied.";

// In-program gate validation: UTF-8 text, 1-200 characters, not only whitespace.
function validateGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`gate: character count ${chars} outside 1..200`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: text is only whitespace");
  }
  // Round-trip through UTF-8 to prove the text encodes cleanly.
  const roundTripped = Buffer.from(text, "utf8").toString("utf8");
  if (roundTripped !== text) {
    throw new Error("gate: text does not round-trip as UTF-8");
  }
}

function main(): void {
  validateGate(LINE);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");

  writeFileSync(outPath, LINE, "utf8");

  // Read back and require byte-identical content.
  const written = readFileSync(outPath);
  const expected = Buffer.from(LINE, "utf8");
  if (!written.equals(expected)) {
    throw new Error("read-back mismatch: entry.txt is not byte-identical");
  }

  console.log(`wrote ${outPath} (${expected.length} bytes)`);
}

main();
