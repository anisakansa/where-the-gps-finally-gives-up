import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Winner of a 34-candidate local pairwise tournament judged on the
// competition's own criteria (RULES.txt, in order): the GPS itself giving up,
// a real laugh (double confession / betrayal), flat passive-aggressive
// device voice, instantly got in one line, fresh wording.
// Runner-up: "In 200 metres, turn left. After that, you are on your own. You always were."
const ENTRY =
  "I have no route for you. I never did. I just liked the sound of my voice.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
