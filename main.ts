// Nightshift tagline entry for the make.fun bounty.
// Writes one tagline, byte-exact, to entry.txt inside the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const tagline =
  "Nightshift reads the x402 agent-payments economy on-chain — and owns its mistakes in public.";

// Contest limits: 1-100 characters, under 15 words. Fail loudly if violated.
const wordCount = tagline.trim().split(/\s+/).length;
if (tagline.length < 1 || tagline.length > 100 || wordCount >= 15) {
  console.error(
    `tagline invalid: ${tagline.length} chars, ${wordCount} words (need 1-100 chars, <15 words)`,
  );
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), tagline, "utf8");
