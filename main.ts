// The One-Sentence Dev Horror Story
// Writes one single-sentence horror story (<= 200 chars) to entry.txt.
import { mkdirSync, readdirSync, rmSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const STORY =
  "The Friday deploy went green on every check, so I logged off, and at 3am the pager screamed that the monitoring system itself had been the first thing to die.";

// Guard: the gate requires 1-200 characters and a single sentence.
if (STORY.length < 1 || STORY.length > 200) {
  throw new Error(`Story is ${STORY.length} characters, must be 1-200.`);
}
const terminators = STORY.match(/[.!?]/g) ?? [];
if (terminators.length !== 1 || !STORY.endsWith(".")) {
  throw new Error("Story must be exactly one sentence ending with a period.");
}

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");

// Create the output directory (recursive) and clear only its contents,
// never the directory itself, so a grader-mounted /output stays intact.
mkdirSync(OUT_DIR, { recursive: true });
for (const name of readdirSync(OUT_DIR)) {
  rmSync(join(OUT_DIR, name), { recursive: true, force: true });
}

const outPath = join(OUT_DIR, "entry.txt");
writeFileSync(outPath, STORY, "utf8");
chmodSync(outPath, 0o644);
