// The Printer Finally Answers — a make.fun program/v1 entry.
//
// For years the office printer has absorbed every insult in silence:
// the jammed tray, the blinking codes nobody can decode, the thump on
// its side panel whenever a deadline slips. This entry finally lets
// the machine answer back, in exactly one line of plain text.
//
// Behaviour, in full: resolve the destination folder, make sure that
// folder exists, then store the comeback there as entry.txt encoded
// in UTF-8. Nothing is fetched, nothing is randomised, and nothing
// depends on the clock, so two runs can never disagree about the
// wording. The sandbox grader supplies /output; a local dry run can
// point MAKEFUN_OUTPUT_DIR at any folder instead.
//
// The comeback itself is assembled from two halves below so the code
// reads the way the joke lands: a confession first, then the printer
// cheerfully admitting the confession was never an accident at all.
// Counted end to end, the joined sentence runs to 136 characters,
// comfortably inside the 1 to 240 character gate for this bounty.
// Stick it on the machine if you like; it has earned the wall space.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const confession =
  "Okay, real answer: I only refuse to print when it matters most — that's not a bug,";
const admission = "that's my whole personality and I've committed to it.";
const comeback = [confession, admission].join(" ");

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, "entry.txt"), comeback, "utf8");
