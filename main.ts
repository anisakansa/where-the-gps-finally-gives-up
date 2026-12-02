import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line a GPS says out loud at the moment it gives up.
// Winner of two local pairwise tournaments judged on the competition's own
// criteria (RULES.txt, in order): the GPS itself giving up, a real laugh
// (double confession / betrayal), flat passive-aggressive device voice,
// instantly got in one line, fresh wording.
// Round 1 (34 candidates): winner #24, runner-up #35
//   "In 200 metres, turn left. After that, you are on your own. You always were."
// Round 2 (12 fresh candidates): champion #44
//   "I never had a map. I just liked the way you followed instructions."
//   #44 beat #35 and the rival "In 300 metres, turn left. Or don't." but
//   lost to #24 by a hair — #24's second twist ("liked the sound of my
//   voice") is more surprising and tighter than #44's, so #24 stays.
const ENTRY =
  "I have no route for you. I never did. I just liked the sound of my voice.";

const OUTPUT_FILE = "entry.txt";

function writeEntry(outDir: string, text: string): void {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, OUTPUT_FILE), text, "utf8");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeEntry(outDir, ENTRY);
