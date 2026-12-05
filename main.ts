import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The apology after the wrong fix — revised line.
// Tighter read-aloud: "wrong bug / right bug" parallel, confidence
// ("so confidently that") drives the joke straight into the undercut.
const LINE =
  "Sorry — I fixed the wrong bug so confidently that the right bug sent me a thank-you note.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
chmodSync(outPath, 0o644);
