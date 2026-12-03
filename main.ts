// One Emoji for Your Wallet Today
// make.fun bounty: u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9
//
// The task: write exactly one emoji to /output/entry.txt — the single emoji
// that best shows what the entrant's wallet looks like today. An AI judge
// reads the entries two at a time and ranks the ones that hit hardest:
// funniest first, then most painfully accurate, then instantly understood
// by any trader. One paid place, winner takes the whole $2.
//
// The pick: MELTING FACE, U+1FAE0.
//
// Why this one, against the judge's brief in order:
//   1. It shows a wallet mood, not an object. A face is a mood; the bounty
//      asks what the wallet looks like today, and a melting face is the
//      wallet itself melting — value dripping away day after day.
//   2. It is the funniest honest answer. Money flying away and charts going
//      down are clip-art; a face quietly liquefying is a joke with a
//      punchline every trader has lived through.
//   3. It is painfully accurate. Portfolios do not explode, they melt:
//      a little every day, until there is a puddle where the money was.
//   4. Every trader reads it instantly. "Melting" is the word the whole
//      market uses for a slow bleed, in any language.
//   5. It is exactly one emoji: a single code point, four bytes in UTF-8,
//      no variation selector, no joiner, no trailing newline — the smallest
//      possible valid entry, which is also the tie-break the rules use.
//
// The runners-up stay in this file as the record of the choice, so a reader
// can see what lost and why. The program always ships the winner; there is
// no randomness, no input, no network and no clock in the pick, so every
// run writes the same four bytes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

type Candidate = {
  emoji: string;
  name: string;
  whyItLost: string;
};

// Ranked shortlist, best first. The winner is SHORTLIST[0]; the rest are
// here so the reasoning is on the record, not because the program hesitates.
const SHORTLIST: Candidate[] = [
  {
    emoji: "🫠",
    name: "MELTING FACE (U+1FAE0)",
    whyItLost: "",
  },
  {
    emoji: "🪦",
    name: "HEADSTONE (U+1FAA6)",
    whyItLost:
      "RIP-wallet gag, but a tombstone is a verdict, not a mood, and it reads as a joke about death rather than about money melting.",
  },
  {
    emoji: "🩸",
    name: "DROP OF BLOOD (U+1FA78)",
    whyItLost:
      "Bleeding portfolio is trader slang, but it is grim, not funny, and the judge weighs funniness before accuracy.",
  },
  {
    emoji: "🪫",
    name: "LOW BATTERY (U+1FAAB)",
    whyItLost:
      "Wallet drained is a good image, but a battery is a device, not a wallet, and it needs a second of thought to land.",
  },
  {
    emoji: "💸",
    name: "MONEY WITH WINGS (U+1F4B8)",
    whyItLost:
      "Money flying away is the first emoji everyone reaches for, so it is the most duplicated entry in the field.",
  },
];

const PICK: Candidate = SHORTLIST[0];

const OUT_DIR = "/output";
const OUT_FILE = "/output/entry.txt";

// The entry must be exactly one emoji and nothing else: one code point,
// no trailing newline, no extra whitespace. The gate allows 1 to 280
// characters, and the leaderboard tie-break favours fewer bytes, so the
// file holds the four UTF-8 bytes of the pick and nothing more.
function validate(emoji: string): void {
  const points = [...emoji];
  if (points.length !== 1) {
    throw new Error(`expected exactly one emoji, got ${points.length} code points`);
  }
  if (emoji.trim() === "") {
    throw new Error("emoji must not be whitespace");
  }
}

function main(): void {
  const { emoji, name } = PICK;
  validate(emoji);

  // Create the output directory if it is missing. Never delete it and never
  // recreate it: the grader creates it, and clearing it is all that is ever
  // needed. This program only ever writes the one file inside it.
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, emoji, "utf8");

  // Read it back and prove the file on disk is exactly the pick, byte for
  // byte, before reporting success.
  const written = readFileSync(OUT_FILE, "utf8");
  if (written !== emoji) {
    throw new Error(`readback mismatch in ${OUT_FILE}`);
  }
  console.log(
    `wrote ${name} (${Buffer.byteLength(written, "utf8")} bytes) to ${OUT_FILE}`,
  );
}

main();
