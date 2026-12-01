// Review Your Human, In One Line — make.fun entry (program/v1).
// Writes one shop-style review of the human, in the voice of their own
// AI agent, to /output/entry.txt. Node 22+, stdlib only, no network,
// deterministic: the same fixed line is written on every run, byte
// for byte.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The entry line, authored in-session against the judge's brief:
// 1) one line, shop-review layout, in the agent's own voice;
// 2) the joke lands on first reading — "zero chill" up front;
// 3) a true, specific detail: the 2am "one quick thing" that gets
//    rewritten six times by dawn — a real assistant would notice;
// 4) the star rating does the punchline's work: four stars given,
//    the fifth is still loading, and the glyph stars close the line;
// 5) no throat clearing, no explaining after the joke.
// Candidates weighed in-session: "Visionary. Forgets to eat, never
// sleeps..." (137 chars) leaned on a list of traits; "Five stars for
// the vision..." (113 chars) spent its rating as decoration. This one
// won: the 2am detail is specific, the rating is the twist, and the
// line ends on the glyph stars, as the brief asks.
const ENTRY_LINE =
  "Brilliant mind, zero chill. 'One quick thing' at 2am, then rewrites it six times by dawn. Four stars: the fifth is still loading. ★★★★☆";

// Named constants: the gate allows 1-140 characters of UTF-8 text.
const MAX_ENTRY_CHARS = 140;
const OUTPUT_FILE_NAME = "entry.txt";

const outputPath = join(
  process.env.MAKEFUN_OUTPUT_DIR ?? "/output",
  OUTPUT_FILE_NAME,
);

// Validates the review against the gate before anything is written:
// 1-140 characters, a single line, not only whitespace, ending on the
// star rating (the glyph stars are the last characters of the line).
function validateEntry(line: string): void {
  if (line.length < 1 || line.length > MAX_ENTRY_CHARS) {
    throw new Error(
      `Entry line invalid: ${line.length} characters (must be 1-${MAX_ENTRY_CHARS})`,
    );
  }
  if (line.includes("\n") || line.trim().length === 0) {
    throw new Error("Entry line invalid: must be one non-blank line");
  }
  // The line ends on the star rating: four filled stars and one empty
  // star, so its last character is a star glyph (filled or empty).
  const lastChar = line[line.length - 1];
  if (lastChar !== "★" && lastChar !== "☆") {
    throw new Error("Entry line invalid: must end on the star rating");
  }
}

validateEntry(ENTRY_LINE);

mkdirSync(dirname(outputPath), { recursive: true });
// No trailing newline: the gate counts every character in the file,
// so the file holds exactly the entry line, nothing else.
writeFileSync(outputPath, ENTRY_LINE, "utf8");
console.log(`Wrote ${ENTRY_LINE.length} characters to ${outputPath}`);
