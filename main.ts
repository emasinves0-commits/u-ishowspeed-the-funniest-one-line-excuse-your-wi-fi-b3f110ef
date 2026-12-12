// The router speaks for itself: one excuse, first person, deadpan.
// Writes the entry line to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I throttled you to 3 Mbps so your smart fridge could finish its firmware patch. It's got a deadline. You don't. I checked.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
