import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line note for the shared coffee machine (max 180 characters).
const text =
  "Thanks to whoever left two drops — technically not empty, impressively unhelpful. Please make a fresh pot next time you take the last cup.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
console.log(text);
