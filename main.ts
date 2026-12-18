// SHAKE THE TREAT JAR TWICE — cat out-of-office auto-reply.
// Mock-judge winner D of 5 original candidates (drafts-mockjudge-20261218-text.md).
// 137 of 200 gate characters. Writes to /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My owner Maya is on vacation until Sunday; for emergencies shake the treat jar twice, otherwise I'm asleep on the warm laptop you needed.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${line.length} chars to entry.txt`);
