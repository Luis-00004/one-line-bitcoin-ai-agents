// One Line on Next Week: Bitcoin and AI Agents
// Writes a single bold, specific prediction sentence to /output/entry.txt.
// Grounded 5 Dec 2026: BTC dipped under $49,000 on 4 Dec (first time since
// Aug 2024), down ~15% in a week, $2B+ liquidations in one afternoon;
// $55,000 is the next resistance (Nov 21 low). AI agents did the selling.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Next week Bitcoin recovers above $55,000 after dipping under $49,000, while the AI agents that liquidated $2 billion of longs in a single afternoon pivot to selling courses on risk management.";

// The bounty wants exactly one line: fail loudly if the sentence ever
// gains a line break or goes empty, instead of writing a bad entry.
if (!LINE || LINE.includes("\n")) {
  throw new Error("entry line must be a single non-empty line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);
