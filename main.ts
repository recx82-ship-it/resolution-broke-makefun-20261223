import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Confession structure: a firm February deadline, broken on day two,
// with the takeaway disguised as a salad wearing a burger as a hat.
const line =
  "My resolution was no takeaway until February; I broke it on January 2nd ordering a 'salad' that arrived wearing a burger as a hat.";

const LIMIT = 160;
if (/[\r\n]/.test(line)) throw new Error("Confession must be one line.");
if (!line.trim()) throw new Error("Confession must not be blank.");
if (line !== line.trim()) throw new Error("No padding around the confession.");
const out = line + "\n";
if ([...out].length > LIMIT) {
  throw new Error(`Line is ${[...out].length} chars incl. newline; limit ${LIMIT}.`);
}
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), out, "utf8");
