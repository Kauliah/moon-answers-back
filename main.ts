// The Moon Finally Answers Back — make.fun bounty
// u-mang-the-moon-finally-answers-back-781a7ec1
//
// One line, in the voice of the Moon replying at last to the wishes, howls
// and late-night promises of everyone staring up at it. The program writes
// exactly that line to /output/entry.txt and nothing else.
//
// Run: node main.ts   (Node 22+, no dependencies)

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line. Drafted fresh in this session: the Moon answers three classic
// wishes at once — love, money, and a sign — with the turn that the sign
// they keep begging for is the Moon itself, still on duty, still unpaid,
// still listening to the 2 a.m. howling.
const ENTRY =
  "You wished on me for love, money, and a sign. The sign is me \u2014 still here, still unpaid, still listening to you howl at 2 a.m.";

// Where the grader expects the entry. The harness sets MAKEFUN_OUTPUT_DIR;
// otherwise the kit's documented default is /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

// Gate rules, checked before anything is written: 1 to 240 characters,
// a single line, not only whitespace, no control characters.
if (ENTRY.length < 1 || ENTRY.length > 240) {
  fail(`entry is ${ENTRY.length} characters, must be 1-240`);
}
if (ENTRY !== ENTRY.trim()) fail("entry has leading or trailing whitespace");
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  fail("entry must be a single line");
}
if (/[\u0000-\u001f\u007f]/.test(ENTRY)) {
  fail("entry contains control characters");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");

// Read it back and refuse to finish unless the bytes are exactly the line.
const written = readFileSync(outFile, "utf8");
if (written !== ENTRY) fail("entry.txt does not match the line exactly");

console.log(
  `Wrote ${ENTRY.length} characters (${Buffer.byteLength(ENTRY, "utf8")} bytes) to ${outFile}`,
);
console.log(ENTRY);
