// The router speaks for itself: one excuse, first person, deadpan.
// Writes the entry line to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I dropped you at 2:47 a.m. because your smart fridge renewed its DHCP lease for the 40th time, and somebody in this house had to set a boundary.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
