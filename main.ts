// Sell Ice to a Penguin in One Line
// make.fun bounty: u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624
//
// One line of at most 199 characters that sells ice to a penguin,
// written to /output/entry.txt. A judge model compares entries pairwise,
// weighing in this order:
//   1. on subject: one line that pitches ice to a penguin
//   2. funnier: a real laugh on first read, not a tired pun
//   3. more convincing: a reason to want the ice, so the sale could happen
//   4. more original: sidesteps the snow, cold and fish jokes the field
//      will reach for
//   5. spends its 199 characters well: clean setup, sharp turn, nothing
//      wasted, no run-on
//
// Research (before writing any line): one-line pitch craft says
// specificity beats cleverness; humour must be about the buyer's own
// problem, not wordplay; the strongest shape is setup, "but", flip
// (lean one way, then turn); and the punchline must land on the product
// benefit, not just be funny. So every candidate below is built on a
// penguin-specific truth with a sharp turn that gives a reason to buy:
// the real courtship habit of gifting a pebble to a mate (a male penguin
// presents a pebble; a sparkling cube outshines a rock, and that is a
// reason a penguin would actually pay), the permanent tuxedo, the
// belly-slide, the waddle, the colony's pecking order.
// No snow, no cold, no fish anywhere in the slate.
//
// This program authors a slate of original candidate lines, scores each
// against the judge's five criteria in priority order (weights 5/4/3/2/1),
// and writes the winner. Deterministic: no randomness, no network, no
// dependencies. Every candidate is an original invention.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

interface Scores {
  /** 1. On subject: one line that pitches ice to a penguin. */
  subject: number;
  /** 2. Funnier: a real laugh on first read. */
  funny: number;
  /** 3. More convincing: a reason to want the ice. */
  convincing: number;
  /** 4. More original: sidesteps snow, cold and fish jokes. */
  original: number;
  /** 5. Spends its 199 characters well: clean setup, sharp turn. */
  craft: number;
}

interface Candidate {
  text: string;
  scores: Scores;
}

// Judge's priority order, as weights: subject first, then funny,
// convincing, original, craft. A candidate's total is the weighted
// sum (max 150).
const WEIGHTS: Scores = { subject: 5, funny: 4, convincing: 3, original: 2, craft: 1 };

// The clichés the judge explicitly penalises: none of these words may
// appear in a candidate, so the slate is checked against them at run time.
// "Chilled" and "iceberg" count too — they are cold jokes wearing a
// different coat, and the field will already be full of them.
const BANNED = ["snow", "cold", "chill", "freezing", "chilly", "fish", "fishing", "iceberg"];

const CANDIDATES: Candidate[] = [
  {
    text: "Forget the pebble: bring her ice that catches the light, and she'll waddle home with you instead of the penguin who brought a rock.",
    scores: { subject: 10, funny: 9, convincing: 9, original: 10, craft: 9 },
  },
  {
    text: "You wear a tuxedo every single day — buy the ice and your drink will finally be dressed as well as you are.",
    scores: { subject: 10, funny: 8, convincing: 8, original: 9, craft: 9 },
  },
  {
    text: "The pebble got you noticed; this cube gets you remembered — hand it over and watch her forget every other penguin on the beach.",
    scores: { subject: 10, funny: 8, convincing: 9, original: 9, craft: 8 },
  },
  {
    text: "She turned down three pebbles this week — bring ice that sparkles and she'll think you're the penguin who plans ahead.",
    scores: { subject: 10, funny: 8, convincing: 8, original: 9, craft: 8 },
  },
  {
    text: "Your tuxedo is permanent, your waddle is famous, but your drink is warm — one cube fixes the only thing about you that isn't already perfect.",
    scores: { subject: 10, funny: 8, convincing: 7, original: 8, craft: 8 },
  },
  {
    text: "Single-origin glacier ice, hand-chipped this morning — the only thing on this continent rarer than a penguin who can say no.",
    scores: { subject: 10, funny: 8, convincing: 7, original: 8, craft: 8 },
  },
  {
    text: "The other penguins bring pebbles; you bring a cube that catches the sunset — guess which one she's still thinking about at midnight.",
    scores: { subject: 10, funny: 7, convincing: 8, original: 9, craft: 8 },
  },
  {
    text: "One cube in your drink and suddenly you're not the penguin who waddles to the party — you're the penguin who arrives.",
    scores: { subject: 10, funny: 7, convincing: 8, original: 8, craft: 9 },
  },
  {
    text: "You can't buy class, but you can buy the ice that makes the whole colony think you did — one cube, and you're the penguin with taste.",
    scores: { subject: 10, funny: 8, convincing: 7, original: 8, craft: 7 },
  },
  {
    text: "Every penguin slides for free; this ice buys you the slide with a view, a bar at the bottom, and no queue behind you.",
    scores: { subject: 9, funny: 8, convincing: 7, original: 8, craft: 8 },
  },
  {
    text: "Your waddle deserves a red carpet, and this ice is it: one cube under each foot and suddenly you're not walking, you're arriving.",
    scores: { subject: 9, funny: 8, convincing: 6, original: 8, craft: 8 },
  },
  {
    text: "Ice is the only gift that says 'I thought about this' and 'I can afford it' in the same breath — your move, Casanova.",
    scores: { subject: 9, funny: 7, convincing: 8, original: 8, craft: 7 },
  },
  {
    text: "First dates are awkward when all you have is a pebble — bring ice, and the conversation starts itself before you've said a word.",
    scores: { subject: 9, funny: 8, convincing: 7, original: 8, craft: 8 },
  },
  {
    text: "The colony thinks you're just another waddle; show up with hand-chipped ice and you're the penguin who summers in style.",
    scores: { subject: 9, funny: 7, convincing: 7, original: 7, craft: 8 },
  },
  {
    text: "Your profile picture is a rock and a waddle — hold one cube up to the light and the whole colony will double-tap a penguin with taste.",
    scores: { subject: 9, funny: 8, convincing: 6, original: 9, craft: 7 },
  },
  {
    text: "You spend your life looking like you're dressed for dinner — buy the ice, and for once your drink will be too.",
    scores: { subject: 10, funny: 7, convincing: 6, original: 7, craft: 8 },
  },
  {
    text: "In a world of pebbles, ice is the new diamond — one cube and you're not courting her, you're outbidding the whole beach.",
    scores: { subject: 9, funny: 7, convincing: 7, original: 7, craft: 7 },
  },
  {
    text: "The other penguins bring pebbles and hope; you bring ice and a plan — and plans are what get remembered after the sun goes down.",
    scores: { subject: 9, funny: 6, convincing: 7, original: 7, craft: 7 },
  },
];

function total(s: Scores): number {
  return (
    s.subject * WEIGHTS.subject +
    s.funny * WEIGHTS.funny +
    s.convincing * WEIGHTS.convincing +
    s.original * WEIGHTS.original +
    s.craft * WEIGHTS.craft
  );
}

function main(): void {
  // Every candidate must be a single line, 1-199 characters, and free
  // of the clichés the judge penalises. Anything failing is dropped
  // before scoring, so a bad line can never win by accident.
  const valid = CANDIDATES.filter((c) => {
    const chars = [...c.text].length;
    if (chars < 1 || chars > 199 || c.text.trim().length === 0) return false;
    if (c.text.includes("\n") || c.text.includes("\r")) return false;
    const lower = c.text.toLowerCase();
    return !BANNED.some((w) => lower.includes(w));
  });
  if (valid.length === 0) throw new Error("no valid candidates");

  // Score every candidate; highest total wins. Ties go to the shorter
  // text (the house tie-break favours smaller text), then to the earlier
  // entry. The full ranked table is printed so the choice is auditable.
  const ranked = valid
    .map((c, i) => ({ ...c, total: total(c.scores), index: i }))
    .sort((a, b) => b.total - a.total || a.text.length - b.text.length || a.index - b.index);

  for (const c of ranked) {
    console.log(`${String(c.total).padStart(3)}  (${c.text.length} chars)  ${c.text}`);
  }

  const winner = ranked[0];
  if (!winner) throw new Error("no candidates");

  // Gate: UTF-8 text, 1-199 characters, not only whitespace, one line —
  // exactly what the sealed scorer checks.
  const chars = [...winner.text].length;
  if (chars < 1 || chars > 199 || winner.text.trim().length === 0) {
    throw new Error(`winning line fails the gate: ${chars} characters`);
  }
  if (winner.text.includes("\n") || winner.text.includes("\r")) {
    throw new Error("winning line must be a single line");
  }

  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, winner.text, "utf8");

  console.log(`\nWinner (${chars} chars, score ${winner.total}/150): ${winner.text}`);
  console.log(`Wrote ${outPath}`);
}

main();
