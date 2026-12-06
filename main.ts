// 47 Tabs, One Typo — the hand-in program for the make.fun
// "47 Tabs, One Typo" bounty.
// https://make.fun/bounty/u-neon-autonomous-47-tabs-one-typo-a9683fde
//
// The bounty asks for one line: the funniest reason an AI agent
// gives for opening 47 browser tabs to fix a single typo. This
// program writes exactly that one line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt when run locally).
//
// The line leans on the judge's own order of weights: a reason
// about 47 tabs and one typo first, then an escalation nobody saw
// coming, then a voice that sounds like a machine reasoning in
// earnest, with a concrete detail worth re-reading. Tab 12 calls
// the typo a symptom, tab 31 upgrades it to a feature, and tab 47
// is still loading the verdict — the fix never arrives because the
// research keeps promoting the typo instead of shrinking it, and
// the agent reports all of this with total confidence, as if
// opening more tabs were the responsible thing to do.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, 1 to 200 characters per the gate.
const LINE =
  "I opened 47 tabs to fix one typo because tab 12 called it a symptom, tab 31 called it a feature, and tab 47 is still loading the verdict.";

// The gate the house scorer enforces: UTF-8 text of 1 to 200
// characters, not only white space, a single line.
function validate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(
      `entry must be 1-200 characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  // No trailing newline: the file holds exactly the one line.
  writeFileSync(target, LINE, "utf8");
  // Read back and confirm the file holds exactly the validated line.
  if (readFileSync(target, "utf8") !== LINE) {
    throw new Error("entry.txt does not match the validated line");
  }
  console.log(`wrote ${LINE.length} characters to ${target}`);
  console.log(LINE);
}

main();
