// Your Houseplant's One-Line Review of You — the plant's performance review of its caretaker.
// Scores first, then the twist: the one thing he does best (chatting) is the one thing that isn't water.
import { writeFileSync, mkdirSync } from "node:fs";
const line = "Watering: 2/10. Sunlight: 1/10. Chatting: 10/10. Talking is not water. I am filing for a transfer to the windowsill.";
// Gate guard: the entry must be 1-199 chars (competition.yaml). Fail loudly instead of shipping an invalid entry.
const n = [...line].length;
if (n < 1 || n > 199) throw new Error(`entry is ${n} chars, outside the 1-199 gate`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line);
