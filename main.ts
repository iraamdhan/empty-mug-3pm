import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
const line = "3 PM. The mug is empty, the deadline isn't. Somewhere between the last sip and this sigh, I became a person who negotiates with appliances.";
writeFileSync(join(out, 'entry.txt'), line + "\n");
