# @playful-pixels/worksheets

React components for printable kids' worksheets. US Letter, ages 3–9,
greyscale-safe by construction.

```bash
npm install && npm run build
```

## Use

Import the stylesheet once, then compose. **Every worksheet must be wrapped in
`<Sheet>`** — the age-band class it applies is where all the sizing tokens
live, so components used outside one render at the wrong size with no error.

```tsx
import '@playful-pixels/worksheets/styles.css';
import { Sheet, WorksheetHeader, InstructionBand, TracingBox, TracingRow }
  from '@playful-pixels/worksheets';

<Sheet ageBand="5-7" header={<WorksheetHeader title="The Letter S s" />}>
  <InstructionBand icon="✏️">Trace the letters.</InstructionBand>
  <TracingBox>
    <TracingRow support="solid">Ss Ss Ss</TracingRow>
    <TracingRow support="outline">Ss Ss Ss</TracingRow>
    <TracingRow support="ghost">Ss</TracingRow>
  </TracingBox>
</Sheet>
```

Set `mono` on the `Sheet` to preview how the page photocopies. Check every
worksheet that way before printing a class set.

## Source of truth

The stylesheet is **not** maintained here. `../assets/playful-pixels.css` owns
every colour, size and rule; `npm run sync-css` copies it into `styles/` before
each build, so the two cannot drift. Change design values there, never here.

## Verify

```bash
npm run build && npm run render-check
node ../tools/check-worksheet.mjs .render-check.html
```

Fails the page if it overflows US Letter or if the printed letters do not sit
on the drawn guide lines.
