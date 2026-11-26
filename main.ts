import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "My human's last keystroke was a space, and nothing followed it.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
