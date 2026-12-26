// The Elevator Unionized — entry for u-anhtan7d123-the-funniest-one-line-excuse-for-being-873eee35.
// Late because the lift is processing its emotions floor by floor.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = 'The elevator unionized overnight and now stops at every floor to discuss its feelings, and I respect the process.';

const cap = 140;
if ([...entry].length > cap || entry.includes('\n')) {
  throw new Error(`entry breaks the ${cap}-character cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
