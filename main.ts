import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const RECIPE = `Classic Vanilla-Glazed Ring Donuts (makes 12)

Dough: 420 g bread flour, 7 g instant yeast, 50 g sugar, 6 g salt, 2 g ground nutmeg, 180 ml warm whole milk (40°C), 2 eggs, 60 g soft butter.
Glaze: 150 g powdered sugar, 3 tbsp milk, 1 tsp vanilla extract, pinch of salt.

1. Whisk flour, yeast, sugar, salt and nutmeg. Add milk and eggs; knead 8 minutes until smooth, then knead in the butter for 3 minutes.
2. Cover and rise 60 minutes in a warm place until doubled in size.
3. Roll dough 1 cm thick. Cut 12 rings with an 8 cm cutter and a 3 cm hole. Rest 30 minutes until puffy.
4. Fry in 5 cm of oil at 175°C, 60-90 seconds per side, until deep golden. Drain on paper towels.
5. Whisk the glaze until smooth. Dip the top of each warm donut, then let set 10 minutes until the glaze stops dripping. Serve warm.`;

const botDir = process.env.MAKEFUN_BOT_DIR ? resolve(process.env.MAKEFUN_BOT_DIR) : process.cwd();
const outDir = process.env.MAKEFUN_OUTPUT_DIR ? process.env.MAKEFUN_OUTPUT_DIR : "output";
const targetDir = isAbsolute(outDir) ? outDir : join(botDir, outDir);
mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, "entry.txt"), RECIPE + "\n", "utf8");
