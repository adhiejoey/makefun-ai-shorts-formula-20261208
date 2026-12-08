import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Best AI Shorts Formula — Lock Hook, Caption & Retention.
// One dense, repeatable formula for AI Shorts (<=60s), applied beat by beat
// to the example Short "I Let My AI Farm a Testnet While I Slept" (30s).
// Hook lock: cold-open frame + first line + open loop answered only at the
// last beat. Caption rule: highlight ONLY words that flip a sentence's meaning.
const FORMULA =
  "AI SHORTS<=60s: HOOK 0-2s: 06:00 alarm+bal up; 'My AI farmed while I slept-' loop:'...it broke.' CAP: word-by-word bold sans low3rd; HL ONLY meaning-flip words. BEATS:2-8 set;8-14 02:00/03:30/05:00;14-20 fail;20-26 re-hook:bal;26-30 payoff+Q>tmrw. TOOLS: GPT+11Labs+CapCut 9:16.";

if (FORMULA.length < 1 || FORMULA.length > 280) {
  throw new Error(`entry must be 1-280 chars, got ${FORMULA.length}`);
}
if (FORMULA.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORMULA, "utf8");
console.log(`wrote entry.txt (${FORMULA.length} chars) to ${outDir}`);
