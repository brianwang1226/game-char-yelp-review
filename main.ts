import { writeFileSync, mkdirSync } from "node:fs";

// Yelp review spoken by a game character. Setup (hoards 47 health
// potions, never uses one) + reversal (died with a full inventory,
// then the player looted the corpse). Concrete habit, star-rating
// energy, short turn.
const line = "One star. He carries 47 health potions and uses none of them. I died holding a full inventory. He looted my corpse.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, line);
