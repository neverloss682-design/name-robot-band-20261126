// Name the Robot Band — make.fun entry (program/v1).
// Writes one funny robot band name plus a few words on its hit song
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node 22 stdlib only. Entry is embedded below as a constant.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The Overclocked Heartbreakers \u2014 their power ballad 'Reboot My Heart' sold out the Toledo scrapyard arena in 0.4 seconds.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
