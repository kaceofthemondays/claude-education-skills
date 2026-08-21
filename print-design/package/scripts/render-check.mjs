/* Renders a worksheet through the component API and writes it to disk, so the
   package can be checked with the same tool as the hand-written examples:

     npm run build && npm run render-check
     node ../tools/check-worksheet.mjs .render-check.html

   If the components have drifted from the stylesheet, the checker's FIT and
   RULING gates catch it here rather than in a classroom. */
import { renderToStaticMarkup } from 'react-dom/server';
import React from 'react';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as PP from '../dist/index.js';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const h = React.createElement;
const css = readFileSync(join(root, 'styles', 'playful-pixels.css'), 'utf8');

const page = h(PP.Sheet, {
  ageBand: '5-7',
  header: h(PP.WorksheetHeader, { title: 'The Letter S s' }),
  footer: h(PP.WorksheetFooter, { note: 'Playful Pixels · The Letter S s' },
    h(PP.RewardBadge, null, 'Great job!')),
},
  h(PP.InstructionBand, { icon: '✏️' }, 'Trace the letters, then write S s on your own.'),
  h(PP.TracingBox, null,
    h(PP.TracingRow, { support: 'solid' }, 'Ss Ss Ss'),
    h(PP.TracingRow, { support: 'outline' }, 'Ss Ss Ss'),
    h(PP.TracingRow, { support: 'ghost' }, 'Ss'),
  ),
  h(PP.ActivityCard, { title: 'Check my work' },
    h(PP.SelfCheck, { items: ['My letters sit on the line.', 'I started each S at the top.'] })),
);

const out = join(root, '.render-check.html');
writeFileSync(out, `<!doctype html><html lang="en"><head><meta charset="utf-8">
<title>Playful Pixels — component render check</title>
<link href="https://fonts.googleapis.com/css2?family=Comic+Neue:wght@400;700&display=swap" rel="stylesheet">
<style>${css}</style></head><body>${renderToStaticMarkup(page)}</body></html>`);
console.log('render-check: wrote ' + out);
