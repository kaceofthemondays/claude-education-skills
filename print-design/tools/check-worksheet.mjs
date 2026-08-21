#!/usr/bin/env node
/* ============================================================================
   Playful Pixels — worksheet checker
   ----------------------------------------------------------------------------
   Catches the three mistakes that actually ship:
     1. The page does not fit on one sheet of Letter.
     2. Off-token values were hardcoded, so the system quietly drifts.
     3. Something only makes sense in colour.

   Usage:  node check-worksheet.mjs <file.html> [more.html ...] [--shots <dir>]
   Needs:  npm i playwright-core   (Chromium is expected at PLAYWRIGHT_BROWSERS_PATH)
   ========================================================================== */
import { readFileSync, existsSync } from 'node:fs';
import { resolve, basename } from 'node:path';

const PAGE_H = 1056;              // 11in at 96dpi
const args = process.argv.slice(2);
const shotIdx = args.indexOf('--shots');
const shotDir = shotIdx > -1 ? args[shotIdx + 1] : null;
const files = args.filter((a, i) => !a.startsWith('--') && i !== shotIdx + 1);
if (!files.length) { console.error('usage: check-worksheet.mjs <file.html> [--shots <dir>]'); process.exit(2); }

/* --- Static lint: off-token values -------------------------------------- */
function lint(src) {
  const problems = [];
  // Strip :root and .pp-age-* blocks — that is where raw values belong.
  const stripped = src
    .replace(/:root\s*\{[\s\S]*?\}/g, '')
    .replace(/\.pp-age-[\d-]+\s*\{[\s\S]*?\}/g, '')
    .replace(/\.pp-mono\s*\{[\s\S]*?\}/g, '')
    .replace(/<!--[\s\S]*?-->/g, '');
  for (const m of stripped.matchAll(/#[0-9a-fA-F]{3,8}\b/g)) {
    problems.push(`hardcoded colour ${m[0]} outside :root — add a --pp-* token instead`);
  }
  for (const m of src.matchAll(/style\s*=\s*"([^"]*)"/g)) {
    problems.push(`inline style attribute: ${m[1].slice(0, 60)} — move it into a pp-* component class`);
  }
  return [...new Set(problems)];
}

let failed = 0;
let chromium = null;
try { ({ chromium } = await import('playwright-core')); } catch { }

for (const f of files) {
  const path = resolve(f);
  if (!existsSync(path)) { console.error(`✗ ${f}: not found`); failed++; continue; }
  console.log(`\n── ${basename(f)} ──`);

  for (const p of lint(readFileSync(path, 'utf8'))) { console.log(`  ✗ TOKENS  ${p}`); failed++; }

  if (!chromium) { console.log('  · install playwright-core to check page fit'); continue; }

  const exe = process.env.PW_CHROMIUM || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome';
  const b = await chromium.launch(existsSync(exe) ? { executablePath: exe } : {});
  const page = await b.newPage({ viewport: { width: 900, height: 1200 }, deviceScaleFactor: 2 });
  await page.goto('file://' + path);
  await page.waitForTimeout(1500);

  // .pp-sheet has min-height 11in, so its rendered height hides how full it
  // is. Drop the min-height to measure what the content actually needs.
  const sheets = await page.evaluate(() =>
    [...document.querySelectorAll('.pp-sheet')].map(s => {
      const prev = s.style.minHeight;
      s.style.minHeight = '0';
      const h = Math.round(s.getBoundingClientRect().height);
      s.style.minHeight = prev;
      return h;
    }));

  sheets.forEach((h, i) => {
    const label = sheets.length > 1 ? `page ${i + 1}` : 'page';
    if (h > PAGE_H + 1) {
      console.log(`  ✗ FIT     ${label} overflows by ${h - PAGE_H}px (~${((h - PAGE_H) / 96).toFixed(2)}in). Cut an activity — do not shrink the writing space.`);
      failed++;
    } else {
      const fill = Math.round((h / PAGE_H) * 100);
      const note = fill > 96 ? ' — very tight, one reflow from overflowing' : '';
      console.log(`  ✓ FIT     ${label} ${h}/${PAGE_H}px, ${fill}% full${note}`);
    }
  });

  if (shotDir) {
    for (const mono of [false, true]) {
      if (mono) await page.evaluate(() => document.body.classList.add('pp-mono'));
      await page.locator('.pp-sheet').first()
        .screenshot({ path: `${shotDir}/${basename(f, '.html')}${mono ? '-mono' : ''}.png` });
    }
    console.log(`  · wrote colour + mono screenshots to ${shotDir}`);
  }
  await b.close();
}

console.log(failed ? `\n${failed} problem(s) found.\n` : '\nAll checks passed.\n');
process.exit(failed ? 1 : 0);
