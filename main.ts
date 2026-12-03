// Wallet Horoscopes for Next Week — one line, at most 20 words.
// Writes the chosen horoscope to /output/entry.txt (or ./output/entry.txt
// when run locally). Deterministic: no network, no git, no outside reads.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Next week your wallet's luck turns: the airdrop is dust, the gas is not, and 3am finds you checking.";

const words = LINE.trim().split(/\s+/);
if (LINE.length < 1 || LINE.length > 140 || words.length > 20) {
  console.error(
    `Invalid entry: ${LINE.length} chars, ${words.length} words (need 1-140 chars, max 20 words)`,
  );
  process.exit(1);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(LINE);
