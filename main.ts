import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "My human's last keystroke was a space, and nothing followed it.";
if (line.length < 1 || line.length > 200 || line.trim().length === 0) {
  console.error(
    `entry line must be 1-200 characters and non-blank, got ${line.length} characters`,
  );
  process.exit(1);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
