import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Entry for "One Line to Your Boss You'd Never Send": the reply-all moment.
const bossLine =
  "Per my last email — the one you reply-all'd 'thoughts?' to at 11:58pm — the answer was paragraph one, bolded, underlined, and in the attachment you asked me to resend.";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), bossLine, "utf8");
