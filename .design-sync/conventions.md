## Playful Pixels — building with this system

These components produce **printed paper for children aged 3–9**, not screens.
That single fact drives every rule below. A design that looks right on a monitor
and fails on a school photocopier has failed.

### Wrapping (required)

Every worksheet must be wrapped in `<Sheet>`. It is one printed US Letter page,
and the `ageBand` you give it is where **all** the sizing lives — writing-row
height, letter size, answer boxes, body text and line weights. A component
rendered outside a `Sheet` gets none of that and silently comes out the wrong
size. There is no error.

```jsx
import '@playful-pixels/worksheets/styles.css';   // also pulls in the font
import { Sheet, WorksheetHeader, WorksheetFooter, InstructionBand,
         TracingBox, TracingRow, ActivityCard, SelfCheck, RewardBadge }
  from '@playful-pixels/worksheets';

<Sheet
  ageBand="5-7"
  header={<WorksheetHeader title="The Letter S s" />}
  footer={<WorksheetFooter note="Playful Pixels · The Letter S s">
            <RewardBadge>Great job!</RewardBadge>
          </WorksheetFooter>}
>
  <InstructionBand icon="✏️">Trace the letters, then write S s on your own.</InstructionBand>
  <TracingBox>
    <TracingRow support="solid">Ss Ss Ss</TracingRow>
    <TracingRow support="outline">Ss Ss Ss</TracingRow>
    <TracingRow support="ghost">Ss</TracingRow>
  </TracingBox>
  <ActivityCard title="Check my work">
    <SelfCheck items={['My letters sit on the line.', 'I started each S at the top.']} />
  </ActivityCard>
</Sheet>
```

`ageBand` is `"3-5"`, `"5-7"` or `"7-9"`. One `Sheet` per page; render several in
sequence for a multi-page worksheet and the page breaks are handled.

### The styling idiom

**Props first — do not write CSS classes of your own.** The components carry the
design language: `ageBand`, `support`, `given`, `mono`. For your own layout glue
between components, use the `--pp-*` custom properties, never literal values:

| Family | Real names |
|---|---|
| Colour | `--pp-ink` `--pp-paper` `--pp-blue` `--pp-yellow` `--pp-pink` `--pp-trace` `--pp-rule` |
| Spacing | `--pp-space-1` … `--pp-space-5` |
| Shape | `--pp-radius-sm` `--pp-radius` `--pp-radius-lg` |
| Type | `--pp-h1` `--pp-h2` `--pp-body` `--pp-small` `--pp-font` |
| Line weight | `--pp-line` `--pp-line-bold` |
| Page | `--pp-page-w` `--pp-page-h` `--pp-page-margin` |

Never hardcode a colour or size. If you need a value the system has no token
for, say so rather than inventing one.

### Print rules you cannot see on screen

1. **Body copy is always `--pp-ink`.** A coloured fill may carry text only if it
   is ≥18px **and** bold — that is why `RewardBadge` and `InstructionBand` are
   yellow and nothing else is. Pink is for icons, dots and shapes; never a text
   background.
2. **Nothing may be distinguished by colour alone.** Emoji photocopy as grey
   blobs, so always pair a meaningful emoji with its word (`🌞 sun`).
3. **One instruction per activity**, verb first, sitting directly above the
   thing it governs. Do not stack two instructions in one `InstructionBand`.
4. **Fade support within the page**: `TracingRow` `support` runs
   `solid` → `outline` → `ghost` → `none`. Never four identical rows.
5. **Fit the page.** Aim for 90–95% full, not 100%. Fewer activities at the
   right size beats more crammed small — split to a second `Sheet` instead of
   shrinking anything. At `ageBand="3-5"` two activities is a full page.
6. **Check `mono`.** Set `mono` on the `Sheet` to see the greyscale version.

### Where the truth lives

`styles.css` and its imports (`_ds_bundle.css`, `fonts/fonts.css`) are the real
definitions — read them before styling anything. Each component's
`.prompt.md` carries its API and usage.

The bundled font is **Comic Neue**, and it is not decoration: every guide-line
position is computed from its measured metrics (`--pp-font-x`, `--pp-font-asc`,
`--pp-font-lba`). Do not substitute a different face for tracing text — the
headline and midline would stop describing the letters that print.
