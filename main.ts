// The 2 AM Three-Ingredient Snack — writes the entry text to entry.txt in MAKEFUN_OUTPUT_DIR
// (falling back to /output), wherever the program is run from.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry: string = "2 AM Crispy Egg-Cheese Toast\nIngredients: 2 slices bread, 1 egg, 2 slices cheese.\n1. Whisk the egg in a shallow bowl; soak both bread slices for 10 seconds per side.\n2. Lay them in a dry nonstick pan on medium heat; put cheese on one slice.\n3. Cook 2 minutes, stack the slices, press gently, then flip and cook 1-2 minutes more.\nRest 1 minute. Crisp custardy edges, molten cheese: grilled cheese and French toast had a midnight baby.";

if (entry.trim().length === 0 || entry.length > 600) {
  throw new Error(`entry must be 1-600 characters, got ${entry.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
