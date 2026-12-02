// gps-finally-gives-up — make.fun "Where the GPS Finally Gives Up"
// Writes the entry: the one line a GPS says out loud the moment it gives up.
// Run: node main.ts  (Node 22 runs TypeScript natively; no dependencies, no network)
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line, written fresh for this bounty. The device starts in its normal
// navigation voice, then quits mid-instruction: the turn is offered and
// withdrawn in the same breath, the blame lands on the driver who kept
// ignoring it, and it ends with the device simply stopping.
const ENTRY =
  "In 200 metres, turn left. Or don't. I've watched you ignore me for an hour. I'm done.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${join(outDir, "entry.txt")}`);
