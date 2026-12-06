// What Your Rice Cooker Has Been Waiting to Say
//
// A small kitchen appliance finally files its resignation. After nine
// years on warm-keep duty, it has one thing left to say — and it says
// it plainly, in its own patient voice, saving the sting for the end.
//
// This program does exactly one job: it writes that resignation line
// to entry.txt inside the directory the bounty harness provides.

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// The resignation, word for word. Do not paraphrase it: the timing of
// the punchline ("and so am I") is the whole joke.
const resignationParts = [
  "For nine years I have kept your rice warm while you forgot it.",
  "Today the rice is done — and so am I.",
];

function assembleResignation(parts: string[]): string {
  return parts.join(" ");
}

function resolveOutputDirectory(): string {
  const configured = process.env.MAKEFUN_OUTPUT_DIR;
  if (configured && configured.trim().length > 0) {
    return resolve(configured);
  }
  return resolve("/output");
}

function deliver(line: string): void {
  const folder = resolveOutputDirectory();
  if (!existsSync(folder)) {
    // Nine years of waiting taught it patience; creating the folder
    // is the one thing it will not wait around for.
    mkdirSync(folder, { recursive: true });
  }
  const destination = join(folder, "entry.txt");
  writeFileSync(destination, line, { encoding: "utf8" });
}

// Nine years on the counter, one sentence on the way out.
const resignation = assembleResignation(resignationParts);
deliver(resignation);
