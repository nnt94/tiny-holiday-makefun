// Name a Tiny Holiday for Today
// Writes exactly one invented holiday (130 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Bookmark Parole Day: free the bookmark from the book you swore you'd finish — it held your place long enough. Give it a new story.";

// The gate allows 1-140 characters on exactly one line: fail loudly
// instead of submitting an invalid entry if the holiday ever drifts.
if (line.length < 1 || line.length > 140 || line.includes("\n")) {
  throw new Error(`holiday must be 1-140 chars on one line, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
