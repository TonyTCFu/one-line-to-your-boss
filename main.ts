import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// Entry for "One Line to Your Boss You'd Never Send": the all-hands
// idea-theft moment, with the speaker-notes detail as the tell.
const ENTRY_TEXT =
  "Loved watching you present my idea at the all-hands. Next time change the font before putting your name on it — my name was still in the speaker notes.";

// Local gate guard: the sealed scorer accepts 1-200 UTF-8 characters,
// not only white space; the bounty asks for a single line.
const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 200;
if (
  ENTRY_TEXT.length < GATE_MIN_CHARS ||
  ENTRY_TEXT.length > GATE_MAX_CHARS ||
  ENTRY_TEXT.trim() !== ENTRY_TEXT ||
  ENTRY_TEXT.includes("\n")
) {
  throw new Error(
    `entry must be one line of ${GATE_MIN_CHARS}-${GATE_MAX_CHARS} characters, got ${ENTRY_TEXT.length}`,
  );
}

const here = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY_TEXT, "utf8");
