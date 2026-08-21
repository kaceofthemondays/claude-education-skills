/* The stylesheet at print-design/assets/playful-pixels.css is the single
   source of truth for the whole design system. The package ships a copy
   rather than a fork — this script refreshes it before every build, so the
   two can never drift. */
import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, '..', '..', 'assets', 'playful-pixels.css');
const outDir = join(here, '..', 'styles');
mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, 'playful-pixels.css'));
console.log('sync-css: playful-pixels.css copied from print-design/assets');
