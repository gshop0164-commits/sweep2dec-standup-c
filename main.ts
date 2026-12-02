// Standup Alibi Sprint, variant C — entry program. Node 22, standard library only.
//
// The joke: the alarms staged a mutiny. Three alarms should be
// bulletproof — instead each one betrays the narrator in a different,
// escalating way. The first snoozes itself, the second simply gives up,
// and the third has gone so far as to enter witness protection, as if the
// alarms were criminals testifying against their owner. The escalation is
// the punchline: every layer of backup fails in a more dramatic fashion
// than the last, and the narrator ends up defenceless against their own
// safety net. It is concrete (three named alarms), unexpected (witness
// protection, for an alarm clock), and it lands in one breath — the payoff
// is the final clause.
//
// The program writes that one line to /output/entry.txt, or to
// $MAKEFUN_OUTPUT_DIR/entry.txt when that variable is set (handy for a
// local run). It refuses to emit anything the gate would reject: blank
// text, more than a single line, or anything over 180 characters.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// The entry itself: three alarms, three betrayals, one of them in hiding.
const ALARM_ALIBI =
  'I set three alarms and all three turned on me — the first snoozed itself, the second gave up, and the third is now in witness protection.';

function die(message: string): never {
  throw new Error(message);
}

// The gate runs before any write, so a bad line fails loudly here instead
// of silently reaching the grader as a broken entry.
const length = [...ALARM_ALIBI].length;
if (length < 1 || length > 180) {
  die(`alibi is ${length} characters, must be 1-180`);
}
if (ALARM_ALIBI.trim() === '' || ALARM_ALIBI.includes('\n')) {
  die('alibi must be a single non-blank line');
}
// The gate counts every character, so a padded line would hand the judge
// whitespace as part of the entry: refuse leading or trailing padding.
if (ALARM_ALIBI !== ALARM_ALIBI.trim()) {
  die('alibi must not start or end with whitespace');
}

const outputFolder = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const outputFile = join(outputFolder, 'entry.txt');

mkdirSync(outputFolder, { recursive: true });
writeFileSync(outputFile, ALARM_ALIBI, 'utf8');

// Verify the round trip: read the file back and demand it hold exactly
// the line the gate just approved. A stray newline or a partial write
// would otherwise hand the grader a different entry from the checked one.
const verified = readFileSync(outputFile, 'utf8');
if (verified !== ALARM_ALIBI) {
  die('round-trip check failed: entry.txt does not match the checked line');
}

console.log(`wrote ${outputFile} (${length} characters)`);
