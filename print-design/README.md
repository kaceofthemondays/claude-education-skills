# Print & Worksheet Design

The rendering layer for this library. The other fourteen domains generate
pedagogy and hand you unstyled text; this one turns it into paper a child can
write on.

| File | What it is |
|---|---|
| [`playful-pixels-worksheet-system.md`](playful-pixels-worksheet-system.md) | The skill. Tokens, components, print rules, and the prompt. |
| [`assets/playful-pixels.css`](assets/playful-pixels.css) | Single source of truth for every colour, size and component. |
| [`assets/worksheet-template.html`](assets/worksheet-template.html) | Blank page, correctly wired. Start here. |
| [`examples/`](examples/) | Two worked worksheets, ages 3–5 and 5–7. |
| [`tools/check-worksheet.mjs`](tools/check-worksheet.mjs) | Fails a worksheet that overflows the page or breaks the token system. |

## Quick start

Open `assets/worksheet-template.html` in a browser and print it. Then change
`pp-age-5-7` to `pp-age-3-5` and print it again — every dimension on the page
rescales from that one class.

To check a worksheet before printing a class set:

```bash
npm i playwright-core
node tools/check-worksheet.mjs examples/letter-Ss-age-5-7.html --shots ./out
```

## The one rule

Never hardcode a colour, size or spacing value. If the system does not have a
token for what you need, add the token. A design system survives exactly as
long as that rule does.
