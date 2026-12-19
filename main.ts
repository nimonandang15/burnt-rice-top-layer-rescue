import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const steps: string[] = [
  "1. Heat off, lid on, don't stir/scrape; rest 2 min so smoke settles.",
  "2. Broad-spoon pale top rice to a clean wide bowl, leaving 1cm above crust; spread loose, no water/mashing.",
  "3. Bread slice on top, damp towel over it, 5 min to absorb smoke; bin bread, fork-fluff, air 1 min.",
];

if (steps.length !== 3) throw new Error(`expected exactly 3 steps, got ${steps.length}`);
const text: string = steps.join("\n") + "\n";
if (text.length > 280) throw new Error(`entry too long: ${text.length} chars`);
const outDir: string = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(text);
