import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const exactText = 'Daily Solana loop, 07:00 UTC, three passes, one score. (1) Price: Pyth — SOL + watchlist; flag 24h moves over 5% and volume above twice the 7-day mean. (2) Flow: Helius — net exchange flows, new wallets over $1k, single-token inflows over $10M. (3) Noise: X mentions vs the 14-day baseline. Score 0–10 per token: 8+ with all three firing sends ONE Telegram alert with the triggering numbers; 5–7 watchlist; under 5 no-trade. One alert per token per day. If a source fails or rate-limits: retry twice, then alert ‘data incomplete’ and trade nothing — a loud failure beats a quiet guess.';

// Keep the specified entry text intact as one named source string.
function buildText(): string {
  return exactText;
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), buildText());
