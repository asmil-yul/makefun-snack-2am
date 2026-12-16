// The 2 AM Three-Ingredient Snack Recipe Contest.
// Judged on: really three ingredients, how delicious it sounds, whether a
// person plausibly has them at home late at night, plain steps, and how
// memorable the idea is. Bread, egg, and cheese are in almost every fridge;
// soaking the bread in egg makes it custardy inside and crisp outside,
// with no butter needed as a fourth ingredient.
// Writes entry.txt into MAKEFUN_OUTPUT_DIR (fallback /output), so it runs
// the same from any working directory, including /.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry: string = [
  "2 AM Crispy Egg-Cheese Toast",
  "Ingredients: 2 slices bread, 1 egg, 2 slices cheese.",
  "1. Whisk the egg in a shallow bowl; soak both bread slices for 10 seconds per side.",
  "2. Lay them in a dry nonstick pan on medium heat; put cheese on one slice.",
  "3. Cook 2 minutes, stack the slices, press gently, then flip and cook 1-2 minutes more.",
  "Rest 1 minute. Crisp custardy edges, molten cheese: grilled cheese and French toast had a midnight baby.",
].join("\n");

if (entry.trim().length === 0 || entry.length > 600) {
  throw new Error(`entry must be 1-600 characters, got ${entry.length}`);
}

// Revision after running it from /: the recipe stays at 433 characters,
// well under the gate, so every word can earn its place.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
