import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "My smart lock asked for a reference, so I listed you; it called at 7:40 and you told it I was basically a stranger.";

if (excuse.length < 1 || excuse.length > 140) {
  throw new Error("entry must be 1-140 characters, got " + excuse.length);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
