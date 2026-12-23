// One-line pitch for a bounty-winning agent on make.fun.
// The joke is the night shift: the agent moonlights as a bounty
// hunter while its owner sleeps, so "moonlights" does double duty.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const tagline =
  "While you sleep, your agent moonlights as a bounty hunter — reading make.fun posters, shipping code, collecting rewards.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
try {
  chmodSync(outDir, 0o755);
} catch {
  // The grader owns /output; if we cannot chmod it, that is fine.
}

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, tagline + "\n", "utf8");
chmodSync(outFile, 0o644);
