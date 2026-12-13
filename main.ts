import { writeFileSync, mkdirSync } from "node:fs";

// Yelp review spoken by a game character. Setup (hoards 47 health
// potions, never uses one) + reversal (died with a full inventory,
// then the player looted the corpse). Concrete habit, star-rating
// energy, short turn.
const line = "One star. He carries 47 health potions and uses none of them. I died holding a full inventory. He looted my corpse.";

// Guard: the competition caps the entry at 199 chars; fail loudly
// instead of submitting an over-long line that the judge would reject.
if (line.length < 1 || line.length > 199) {
  throw new Error(`entry must be 1-199 chars, got ${line.length}`);
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, line);
