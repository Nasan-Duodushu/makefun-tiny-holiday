// Half-Finished Day — a holiday for the project abandoned at ninety percent.
// The celebration is deliberately small: five bad minutes, then cake.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const holiday =
  "Half-Finished Day: pick the project you abandoned at 90%, do its last five minutes badly, and declare the wreckage done — with cake.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (holiday.length > 140) throw new Error(`holiday is ${holiday.length} chars, gate is 140`);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), holiday + "\n", "utf8");
console.log(`wrote ${holiday.length} chars to entry.txt`);
