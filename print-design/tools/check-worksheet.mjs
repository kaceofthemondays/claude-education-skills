#!/usr/bin/env node
/* ============================================================================
   Playful Pixels — worksheet checker
   ----------------------------------------------------------------------------
   Catches the three mistakes that actually ship:
     1. The page does not fit on one sheet of Letter.
     2. Off-token values were hardcoded, so the system quietly drifts.
     3. The tracing font does not match the --pp-font-* metric tokens, so the
        guide lines describe letters that are not on the page.

   Usage:  node check-worksheet.mjs <file.html> [more.html ...] [--shots <dir>]
   Needs:  npm i playwright-core   (Chromium is expected at PLAYWRIGHT_BROWSERS_PATH)
   ========================================================================== */
import { readFileSync, existsSync } from 'node:fs';
import { resolve, basename } from 'node:path';

const PAGE_H = 1056;              // 11in at 96dpi
const args = process.argv.slice(2);
const shotIdx = args.indexOf('--shots');
const shotDir = shotIdx > -1 ? args[shotIdx + 1] : null;
// shotIdx is -1 when --shots is absent, and -1 + 1 === 0 silently dropped the
// first file. Only skip an index when there is genuinely a value to skip.
const skipIdx = shotIdx > -1 ? shotIdx + 1 : -1;
const files = args.filter((a, i) => !a.startsWith('--') && i !== skipIdx);
if (!files.length) { console.error('usage: check-worksheet.mjs <file.html> [--shots <dir>]'); process.exit(2); }

/* --- Static lint: off-token values -------------------------------------- */
function lint(src) {
  const problems = [];
  // Strip :root and .pp-age-* blocks — that is where raw values belong.
  const stripped = src
    .replace(/\/\*[\s\S]*?\*\//g, '')      // CSS comments document real hex values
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
let skipped = 0;
let chromium = null;
try { ({ chromium } = await import('playwright-core')); } catch { }

for (const f of files) {
  const path = resolve(f);
  if (!existsSync(path)) { console.error(`✗ ${f}: not found`); failed++; continue; }
  console.log(`\n── ${basename(f)} ──`);

  for (const p of lint(readFileSync(path, 'utf8'))) { console.log(`  ✗ TOKENS  ${p}`); failed++; }

  if (!chromium) {
    console.log('  ! SKIPPED page-fit and ruling checks — playwright-core not resolvable from here.');
    console.log('    Run `npm i playwright-core` in this directory, or run the checker from one that has it.');
    skipped++;
    continue;
  }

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

  // --- Ruling: do the printed glyphs actually land on the drawn lines? ----
  // The midline and headline are derived from --pp-font-x / --pp-font-asc.
  // Swap the tracing font without re-measuring those and every row lies.
  // Rasterise the glyphs and scan for ink: actualBoundingBoxAscent is not
  // reliable enough here, it disagreed with the real raster by several px.
  const ruling = await page.evaluate(async () => {
    const row = document.querySelector('.pp-hw-row');
    if (!row) return null;
    await document.fonts.ready;
    const txt = row.querySelector('.pp-hw-text');
    if (!txt) return null;
    const ts = getComputedStyle(txt), cs = getComputedStyle(row);
    const fs = parseFloat(ts.fontSize);
    const inch = v => parseFloat(v) * (v.includes('in') ? 96 : 1);
    const xTok = inch(cs.getPropertyValue('--pp-x-height'));
    const asc = parseFloat(cs.getPropertyValue('--pp-font-asc'));
    const family = ts.fontFamily.split(',')[0].replace(/["']/g, '');

    const cv = document.createElement('canvas');
    cv.width = cv.height = Math.ceil(fs * 2);
    const c = cv.getContext('2d');
    const BASE = Math.round(fs * 1.4);
    const height = ch => {
      c.clearRect(0, 0, cv.width, cv.height);
      c.font = `${ts.fontWeight} ${fs}px "${family}"`;
      c.fillStyle = '#000';
      c.fillText(ch, 4, BASE);
      const d = c.getImageData(0, 0, cv.width, cv.height).data;
      for (let y = 0; y < cv.height; y++)
        for (let x = 0; x < cv.width; x++)
          if (d[(y * cv.width + x) * 4 + 3] > 40) return BASE - y;
      return 0;
    };
    return { family, fs:+fs.toFixed(1), xTok,
             xErr:+(height('n') - xTok).toFixed(1),
             ascErr:+(height('l') - fs * asc).toFixed(1) };
  });

  if (ruling) {
    const tol = Math.max(1.5, ruling.xTok * 0.04);
    const bad = Math.abs(ruling.xErr) > tol || Math.abs(ruling.ascErr) > tol;
    if (bad) {
      console.log(`  ✗ RULING  "${ruling.family}" does not match the metric tokens `
        + `(midline off ${ruling.xErr}px, headline off ${ruling.ascErr}px). `
        + `Re-measure --pp-font-x and --pp-font-asc at 400px+ for this font.`);
      failed++;
    } else {
      console.log(`  ✓ RULING  "${ruling.family}" on the lines `
        + `(midline ${ruling.xErr >= 0 ? '+' : ''}${ruling.xErr}px, headline ${ruling.ascErr >= 0 ? '+' : ''}${ruling.ascErr}px)`);
    }
  }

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

// A checker that could not run its main gates must never report success —
// "all checks passed" when two of three were skipped is worse than a failure,
// because it is trusted.
if (failed) console.log(`\n${failed} problem(s) found.\n`);
else if (skipped) console.log(`\nNo problems in the checks that ran, but ${skipped} file(s) had page-fit and ruling SKIPPED. Not a pass.\n`);
else console.log('\nAll checks passed.\n');
process.exit(failed || skipped ? 1 : 0);
