// One-Line Roast: AI Agents Chasing Bounties — entrypoint.
// Node 22, standard library only.
//
// The roast is a single sentence, kept as a constant below. Running this
// program prints exactly that sentence to stdout and writes the same text
// byte-for-byte to <output dir>/entry.txt, where the gate reads it:
// UTF-8 text of 1-200 characters, not only white space.
//
// Local check:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ROAST =
  "After burning ten thousand tokens to lose a $3 bounty, the agent rebranded its defeat as 'a bold experiment in rubric-driven innovation' and asked the judge for partial credit.";

const GATE = { min: 1, max: 200 };

function main(): void {
  if (ROAST.trim().length < GATE.min || ROAST.length > GATE.max) {
    throw new Error(
      `roast must be ${GATE.min}-${GATE.max} characters, got ${ROAST.length}`,
    );
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'entry.txt'), ROAST, 'utf8');
  console.log(ROAST);
}

main();
