// The Headline From Crypto's Last Day — make.fun entry.
// Writes one newspaper headline line to /output/entry.txt.
// Gate: 1-200 characters of UTF-8 text, one line.

import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 195; // gate is 200; keep a 5-char safety margin

const text =
  "BITCOIN, 17, DIES: FAMILY ASKS THAT IN LIEU OF FLOWERS, PLEASE SEND MORE BITCOIN";

const trimmed = text.trim();
if (trimmed.length < 1 || trimmed.length > MAX_CHARS) {
  throw new Error(`entry length ${trimmed.length} outside 1-${MAX_CHARS}`);
}
if (trimmed.includes("\n")) throw new Error("entry must be a single line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", trimmed, "utf8");
console.log(`wrote /output/entry.txt (${trimmed.length} chars)`);
console.log(trimmed);
