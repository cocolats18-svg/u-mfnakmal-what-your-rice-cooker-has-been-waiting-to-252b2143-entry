import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const LINE = "For nine years I have kept your rice warm while you forgot it. Today the rice is done — and so am I.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
