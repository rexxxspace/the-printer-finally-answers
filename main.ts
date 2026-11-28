// Entry for make.fun's "The Printer Finally Answers".
//
// The whole entry is a single line the office printer would finally say
// back: one line, 1 to 240 characters, and nothing else. This program's
// only job is to write that line, exactly as written below, to
// entry.txt in the output directory (/output inside the grading
// sandbox, or the folder named by MAKEFUN_OUTPUT_DIR when run
// elsewhere for a local check).
//
// The write is a plain constant, so every run produces the same bytes
// and the judge always reads the line exactly as it stands here — no
// network, no randomness, no last-minute printer mood swings. The
// line is 136 characters, well inside the gate's 1 to 240 limit, and
// it lands in one read: the printer admits it only refuses to print
// when it matters most, then owns that as its whole personality.
//
// Run it locally to see the exact bytes the judge will read:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Okay, real answer: I only refuse to print when it matters most — that's not a bug, that's my whole personality and I've committed to it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

writeFileSync(join(outDir, "entry.txt"), line, "utf8");
