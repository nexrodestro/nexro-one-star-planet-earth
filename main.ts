// One-star review of Planet Earth: the Moon itself is quitting.
// Lunar recession is real and measured — about 3.8 cm a year — so the
// twist lands as a resignation, not a metaphor: even Earth's own
// companion wants out.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The Moon is leaving at 3.8 cm a year. Even the Moon wants out.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Gate self-check (verification only, output unchanged): the entry must be
// UTF-8 text of 1 to 159 characters, not only whitespace.
const bytes = Buffer.byteLength(LINE, "utf8");
if (LINE.length < 1 || LINE.length > 159 || LINE.trim().length === 0) {
  throw new Error(`gate fail: ${LINE.length} chars, ${bytes} bytes`);
}
