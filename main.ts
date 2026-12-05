import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = "Feeds me, shuts doors, pokes my laptop bed; fails 3am ankle drills, so I can't release him into the wild.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');
