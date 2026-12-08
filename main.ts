// The Daily Solana Research Formula — make.fun entry
// A practical, sequential AI workflow formula for daily Solana market
// research and alerting. Writes the single formula text to
// /output/entry.txt (gate: UTF-8, 1-600 characters, not only whitespace).
// Deterministic: no clock, network, randomness, or environment input, so
// repeated runs produce byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";

const FORMULA: string =
  "07:00 WIB Helius webhooks pull new Raydium pairs; Birdeye ranks 24h movers. " +
  "08:00 filter: liquidity \u2265$50k, volume \u2265$100k, holders \u2265500, top-10 \u226430%, RugCheck \u226570. " +
  "Jupiter checks quote depth; Solscan verifies mint/freeze authority. " +
  "Score=40% liquidity+30% volume+30% holder growth. " +
  "Hourly recheck; Telegram alerts only score \u226575 with 1h move \u22658% or holders +20%; one alert/token/6h; " +
  "cheap GPT-4o-mini writes the 21:00 digest. " +
  "Stale >5min skips the token; 3 failed retries with backoff halt the loop and page the operator; " +
  "Helius down: public RPC fallback. Never trade on an alert alone.";

const OUTPUT_PATH = "/output/entry.txt";
const MIN_LENGTH = 1;
const MAX_LENGTH = 600;

function validate(text: string): void {
  const length = [...text].length;
  if (length < MIN_LENGTH || length > MAX_LENGTH) {
    throw new Error(
      `entry length ${length} outside gate ${MIN_LENGTH}-${MAX_LENGTH}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.toLowerCase().includes("seamless")) {
    throw new Error("entry must not contain the word seamless");
  }
}

function main(): void {
  validate(FORMULA);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, FORMULA, "utf8");
  console.log(`wrote ${[...FORMULA].length} characters to ${OUTPUT_PATH}`);
}

main();
