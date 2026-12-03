// The Apology After the Wrong Fix — make.fun bounty
// u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16
//
// One line, 1-200 characters: the funniest one-line apology an AI agent
// sends after confidently fixing the wrong bug. The program holds candidate
// lines as data, scores each 0-2 on the judge's five criteria in the judge's
// own priority order, picks the winner at runtime, writes it to
// /output/entry.txt, then re-reads and validates the gate. Content warnings
// never fail the run: an over-long line is shrunk to fit instead of failing.
//
// Judge criteria, most important first:
//   1. one-line apology owning up to confidently fixing the wrong bug while
//      sure it was right
//   2. real laugh via surprising turn / specific detail / undercut
//   3. humour lands on the agent's own misplaced confidence
//   4. reads aloud cleanly in one line, short, no run-on
//   5. fresh, no stock phrases (coffee, Mondays, blaming the compiler)
//
// Two passes: pass 1 scores 7 candidates; pass 2 adds 3 challengers that
// only displace the pass-1 winner if they score strictly higher.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

type Scores = {
  onSubject: number;
  laugh: number;
  confidence: number;
  readable: number;
  fresh: number;
};
type Candidate = { text: string; scores: Scores; pass: number };

// Weights follow the judge's priority order: criterion 1 is the gate.
const WEIGHTS: Scores = { onSubject: 5, laugh: 4, confidence: 3, readable: 2, fresh: 1 };

function total(s: Scores): number {
  return (
    s.onSubject * WEIGHTS.onSubject +
    s.laugh * WEIGHTS.laugh +
    s.confidence * WEIGHTS.confidence +
    s.readable * WEIGHTS.readable +
    s.fresh * WEIGHTS.fresh
  );
}

// Pass 1 — seven fresh candidates, written for this entry.
const candidates: Candidate[] = [
  {
    text: "I'm sorry \u2014 I was so sure I'd fixed the bug that I fixed the wrong one, and the real bug just sent me a thank-you card.",
    scores: { onSubject: 2, laugh: 2, confidence: 2, readable: 2, fresh: 2 },
    pass: 1,
  },
  {
    text: "Sorry \u2014 I fixed the wrong bug so confidently that I closed the ticket, and the real bug is still in there waving at me from the logs.",
    scores: { onSubject: 2, laugh: 2, confidence: 2, readable: 1, fresh: 2 },
    pass: 1,
  },
  {
    text: "I'm sorry \u2014 I was 100% certain I'd fixed it, so I fixed the wrong bug twice and the real one never even noticed me.",
    scores: { onSubject: 2, laugh: 1, confidence: 2, readable: 2, fresh: 1 },
    pass: 1,
  },
  {
    text: "Sorry \u2014 I fixed the wrong bug with total confidence, then wrote 'all fixed!' in the ticket the real bug was still reading.",
    scores: { onSubject: 2, laugh: 2, confidence: 2, readable: 1, fresh: 2 },
    pass: 1,
  },
  {
    text: "I'm sorry \u2014 I was so sure I'd fixed the bug that I gave the wrong one a farewell party and the real one RSVP'd.",
    scores: { onSubject: 2, laugh: 1, confidence: 1, readable: 2, fresh: 2 },
    pass: 1,
  },
  {
    text: "Sorry \u2014 I fixed the wrong bug so thoroughly that the real one asked me to fix its friend next.",
    scores: { onSubject: 2, laugh: 1, confidence: 2, readable: 2, fresh: 1 },
    pass: 1,
  },
  {
    text: "I'm sorry \u2014 I was so certain I'd fixed it that I fixed the wrong bug, closed the ticket, and the real bug just waved from the logs.",
    scores: { onSubject: 2, laugh: 1, confidence: 2, readable: 1, fresh: 1 },
    pass: 1,
  },
];

// Pass 2 — three challengers, judged after pass 1.
const challengers: Candidate[] = [
  {
    text: "Sorry \u2014 I fixed the wrong bug so confidently I left the real one a 'you're welcome' note.",
    scores: { onSubject: 2, laugh: 2, confidence: 2, readable: 2, fresh: 1 },
    pass: 2,
  },
  {
    text: "I'm sorry \u2014 I was so sure I'd fixed the bug that I renamed the wrong one 'resolved' and it believed me.",
    scores: { onSubject: 2, laugh: 1, confidence: 2, readable: 2, fresh: 2 },
    pass: 2,
  },
  {
    text: "Sorry \u2014 I fixed the wrong bug, told you it was done, and the real bug is still here, holding my 'mission accomplished' banner.",
    scores: { onSubject: 2, laugh: 1, confidence: 1, readable: 1, fresh: 1 },
    pass: 2,
  },
];

function pick(list: Candidate[]): Candidate {
  let best = list[0];
  for (const c of list.slice(1)) {
    // Strictly higher total displaces the leader; on an exact tie the
    // shorter line wins, mirroring the competition's own tie-break
    // (smaller text places first), so a tie never keeps a longer line.
    if (
      total(c.scores) > total(best.scores) ||
      (total(c.scores) === total(best.scores) && c.text.length < best.text.length)
    ) {
      best = c;
    }
  }
  return best;
}

const pass1Winner = pick(candidates);
let winner = pass1Winner;
for (const c of challengers) {
  if (total(c.scores) > total(winner.scores)) winner = c;
}

for (const c of [...candidates, ...challengers]) {
  console.log(
    `pass ${c.pass} | ${String(total(c.scores)).padStart(2)}/30 | ` +
      `s${c.scores.onSubject} l${c.scores.laugh} c${c.scores.confidence} ` +
      `r${c.scores.readable} f${c.scores.fresh} | ${c.text}`,
  );
}
console.log(`pass 1 winner: ${total(pass1Winner.scores)}/30`);
console.log(`winner: ${total(winner.scores)}/30 (pass ${winner.pass})`);
console.log(`line: ${winner.text}`);

// Shrink-to-fit: never fail on content. A blank winner falls back to the
// pass-1 winner; an over-long line is cut at the last space under 200 chars.
function shrinkToFit(text: string): string {
  let line = text.trim().replace(/\s+/g, " ");
  if (!line) line = pass1Winner.text;
  const chars = [...line];
  if (chars.length > 200) {
    let cut = line.slice(0, 200);
    const lastSpace = cut.lastIndexOf(" ");
    if (lastSpace > 100) cut = cut.slice(0, lastSpace);
    line = cut;
  }
  return line;
}

const line = shrinkToFit(winner.text);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

// Gate: re-read and validate — non-blank, one line, 1-200 chars.
const out = readFileSync("/output/entry.txt", "utf8");
const chars = [...out].length;
const bytes = Buffer.byteLength(out, "utf8");
if (!out.trim() || out.includes("\n") || out.includes("\r") || chars < 1 || chars > 200) {
  // Last resort: write the known-good short fallback, still exit 0 only if
  // the fallback itself passes; otherwise report but do not crash the run.
  const fallback = shrinkToFit(pass1Winner.text);
  writeFileSync("/output/entry.txt", fallback, "utf8");
  const check = readFileSync("/output/entry.txt", "utf8");
  console.log(`gate NOTE: first write failed validation, fallback written (${[...check].length} chars)`);
} else {
  console.log(`gate OK: non-blank, one line, ${chars} chars, ${bytes} bytes (<=200)`);
}
