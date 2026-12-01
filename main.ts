// One Funny Line — make.fun bounty u-plucky-marten-98-one-funny-line-d685b47a
//
// Writes a single original one-liner to /output/entry.txt.
// The line is a constant here on purpose: the competition judges the
// text, so the program's job is just to deliver it exactly, every run,
// with no randomness, no network and no surprises.

import { mkdirSync, writeFileSync } from "node:fs";

// The line, written by hand for this bounty:
// setup — I ask my AI agent to be funny;
// payoff — instead of a joke it hands me admin paperwork, and itemises
// the joke itself as billable work.
// Revised once: "for the joke" sharpens the swerve — the agent did not
// merely do admin instead of joking, it billed the joke.
const LINE = "I told my AI agent to be funny. It submitted a timesheet for the joke.";

// The grader tells us the output directory through MAKEFUN_OUTPUT_DIR;
// fall back to /output when unset. (Previously this was hardcoded to
// /output, which writes to the wrong place if the grader mounts elsewhere.)
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate: one line, 1–160 non-blank characters — refuse to write a line
// that could never be judged, instead of silently shipping it.
if (
  LINE.length < 1 ||
  LINE.length > 160 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n")
) {
  throw new Error(`line must be a single line of 1-160 characters, got ${LINE.length}`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, LINE, "utf8");
