// Entry for make.fun's "Wallet Horoscopes for Next Week" bounty
// (u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969), Node 22,
// standard library only.
//
// The task: one line, at most 20 words — next week's horoscope for a
// crypto wallet, judged by a tired degen for the funniest line that still
// rings painfully true. The line below is the oldest degen joke there is:
// the portfolio that "recovers" by losing a zero. It names the wallet,
// the week, and the self-deception, in sixteen words, and it is true
// because every degen has lived it. The gate check below also counts the
// words, so a line that grows past 20 words in a later edit is refused
// before it can be written.
//
// The program writes the line to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 140 characters, not only whitespace,
// at most 20 words). Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The horoscope itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of the line.
const LINE = 'Next week your wallet gains a dollar, loses a zero, and you call it a recovery.';

const MAX_CHARS = 140;
const MAX_WORDS = 20;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gate(line: string): string[] {
  const bad: string[] = [];
  if (!line.trim()) bad.push('empty: the line is only whitespace');
  if (line.length > MAX_CHARS) {
    bad.push(`too long: the line is ${line.length} chars (max ${MAX_CHARS})`);
  }
  const words = line.trim().split(/\s+/).length;
  if (words > MAX_WORDS) {
    bad.push(`too many words: ${words} (max ${MAX_WORDS})`);
  }
  if (line.includes('\n')) bad.push('not one line: the line contains a newline');
  return bad;
}

const failures = gate(LINE);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
console.log(`wrote ${join(outDir, 'entry.txt')} (${LINE.length} chars, ${LINE.trim().split(/\s+/).length} words)`);
