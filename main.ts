// Wallet Horoscopes for Next Week — one line, at most 20 words.
// Writes the chosen horoscope to /output/entry.txt (or ./output/entry.txt
// when run locally). Deterministic: no network, no git, no outside reads.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Next week your wallet's luck turns: the airdrop is dust, the gas is not, and 3am finds you checking.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(LINE);
