---
skill_id: "print-design/playful-pixels-worksheet-system"
skill_name: "Playful Pixels — Printable Worksheet Design System"
domain: "print-design"
version: "1.0"
evidence_strength: "moderate"
evidence_note: "The instructional-design rules in this system (fading support, one instruction per activity, adjacent labelling, explicit letter formation, guide lines) are evidence-backed and cited below. The visual identity itself — the specific palette, the rounded corners, the character of the thing — is an ORIGINAL practitioner framework. It is a house style, not a research finding, and is not claimed as one."
evidence_sources:
  - "Santangelo & Graham (2016) — A comprehensive meta-analysis of handwriting instruction: explicit letter-formation instruction improves legibility and fluency"
  - "Berninger et al. (1997) — Treatment of handwriting problems in beginning writers: transcription fluency constrains composition"
  - "Renkl & Atkinson (2003) — Structuring the transition from example study to problem solving: fading support outperforms all-or-nothing scaffolding"
  - "Sweller, Ayres & Kalyuga (2011) — Cognitive Load Theory: split-attention and redundancy effects"
  - "Mayer (2021) — Multimedia Learning (3rd ed.): the coherence principle — extraneous decoration depresses learning"
  - "W3C (2023) — WCAG 2.2 contrast minimums (1.4.3, 1.4.11)"
input_schema:
  required:
    - field: "activity"
      type: "string"
      description: "What the worksheet should have children do"
    - field: "age_band"
      type: "string"
      description: "One of: 3-5 (pre-writing), 5-7 (early writing), 7-9 (fluent early)"
  optional:
    - field: "learning_target"
      type: "string"
      description: "The specific objective the worksheet serves"
    - field: "page_count"
      type: "integer"
      description: "Number of printed pages (default 1)"
    - field: "print_context"
      type: "string"
      description: "mono photocopier / colour inkjet (default: mono-safe)"
    - field: "student_profiles"
      type: "array"
      description: "From context engine: fine-motor stage, language level, identified needs"
output_schema:
  type: "object"
  fields:
    - field: "worksheet_html"
      type: "string"
      description: "A complete, self-contained, print-ready HTML page built only from system tokens and components"
    - field: "teacher_notes"
      type: "string"
      description: "How to run the activity, what to watch for, what a correct response looks like"
    - field: "system_compliance"
      type: "string"
      description: "Confirmation that no off-token values were introduced, and any new tokens proposed"
chains_well_with:
  - "explicit-instruction/practice-problem-sequence-designer"
  - "memory-learning-science/worked-example-fading-designer"
  - "memory-learning-science/retrieval-practice-generator"
  - "curriculum-assessment/differentiation-adapter"
  - "eal-language-development/language-demand-analyser"
teacher_time: "2 minutes"
tags: ["worksheets", "print", "design-system", "early-years", "handwriting", "accessibility", "tokens"]
---

# Playful Pixels — Printable Worksheet Design System

## What This Skill Does

Turns a described activity into a **print-ready worksheet page** that is visually consistent with every other worksheet in the set, sized correctly for the child's age band, and legible after being photocopied in black and white by a tired school copier.

It exists because the rest of this library generates good *pedagogy* and then hands you unstyled text. This is the rendering layer. It is deliberately a **closed system**: a fixed set of colour, size and spacing tokens, and a fixed set of components assembled from them. Nothing is invented per worksheet. That constraint is the whole point — it is what makes forty worksheets look like one coherent set instead of forty separate documents.

**Assets:**
- `assets/playful-pixels.css` — the tokens and components. Single source of truth.
- `assets/worksheet-template.html` — blank page, correctly wired.
- `examples/letter-Ss-age-5-7.html` — full worked example, ages 5–7.
- `examples/shapes-and-patterns-age-3-5.html` — the same system at ages 3–5.
- `tools/check-worksheet.mjs` — renders a worksheet and fails it for overflowing the page, hardcoding off-token values, using inline styles, or printing letters that do not sit on the drawn guide lines.

```
npm i playwright-core
node print-design/tools/check-worksheet.mjs my-worksheet.html --shots ./out
```

Run it before you print a class set. Page overflow is the most common failure and the least visible on screen, because `.pp-sheet` has a `min-height` that hides how full the page really is.

## Evidence Foundation

Four rules in this system are load-bearing, and each has a reason beyond taste.

**The guide lines are placed from the font's measured metrics.** Commercial primary paper puts the headline at twice the x-height, because that is the proportion of the handwriting *model* a child is taught to form. No text font has those proportions — Comic Neue's ascender is 1.50× its x-height, not 2×. Draw the headline at the paper convention and every capital stops a quarter short of it, which teaches a child that capitals do not reach the top line. So the system measures the font (`--pp-font-x`, `--pp-font-asc`, `--pp-font-desc`, `--pp-font-lba`) and puts the rules where its letters really are. Swap the tracing font and those four numbers must be re-measured — at 400px or larger, because rasterisation rounding biases them low by about 2% at 100px.

Note that capitals still sit a few percent below the headline while ascenders touch it. That is Comic Neue's own design — its capitals are shorter than its ascenders (0.672 vs 0.703 em) — and it is the correct trade: pinning the headline to cap-height instead would make `l`, `h`, `b` and `d` poke above it, which reads as a mistake.

**Handwriting rows carry guide lines, not just a letter to trace.** Santangelo & Graham's (2016) meta-analysis found explicit letter-formation instruction improves both legibility and writing fluency; Berninger et al. (1997) showed transcription fluency constrains what a child can compose at all. A tracing box with no baseline teaches letter *shape* while leaving letter *placement* unspecified, which is how children end up writing legible letters that float at inconsistent heights. Every writing row here draws three rules — headline, dotted midline, baseline — with the baseline as the darkest line on the page and descenders falling into the gap below.

**Support fades within the page, not across the week.** Renkl & Atkinson (2003) found that gradually withdrawing scaffolding outperforms both constant support and its abrupt removal. Tracing rows therefore run solid grey → outline → ghosted → unaided, so the withdrawal happens inside a single sheet.

**One instruction per activity, placed against the thing it instructs.** The split-attention and redundancy effects (Sweller, Ayres & Kalyuga, 2011) predict that a child who must hold an instruction in memory while looking somewhere else loses working-memory capacity to the layout itself. Labels sit adjacent to what they label; instructions sit directly above their activity.

**Decoration is capped.** Mayer's (2021) coherence principle is that interesting-but-irrelevant material depresses learning. Colour here marks structure — this is an instruction, this is a worked example, this is where you write — and is not sprinkled for warmth. Coloured fills are capped at roughly 15% of page area, which also happens to be what keeps a class set affordable to print.

**Explicitly not claimed as evidence-based:** the palette, the rounded corners, the tone of voice, the star badge. Those are craft judgements. They are documented so they stay consistent, not because research supports them.

## The System

### Tokens

| Token | Value | Greyscale luma | Use |
|---|---|---|---|
| `--pp-ink` | `#1F2937` | 40 | All body copy, always |
| `--pp-paper` | `#FAFAF9` | 250 | **Screen only** — drops to white at print |
| `--pp-blue` | `#3B82F6` | 122 | Borders, baselines, structure |
| `--pp-yellow` | `#FBBF24` | 191 | Instruction bands, rewards, worked examples |
| `--pp-pink` | `#EC4899` | 130 | Icons, dots, shapes — never a text background |
| `--pp-trace` | `#C7CBD1` | 202 | The letter a child traces |
| `--pp-rule` | `#9DB8DE` | 180 | Cap / mid / descender guide lines |

Spacing runs `8 / 16 / 24 / 32 / 48px`. Radii are `12 / 16 / 24px`. Line weights are `3px` (minimum for anything a child must see) and `4px`; guide lines are `1.5px` because they are meant to be faint.

### Age bands

Set one class on the sheet and every dimension follows. The anchor is `--pp-x-height` — the physical size of the child's lowercase letters, which is what commercial primary paper is really specifying. These are its sizes.

| Band | x-height | Letter size | Headline→baseline | Body | Typical US grade |
|---|---|---|---|---|---|
| `.pp-age-3-5` | 1/2in (12.7mm) | ~102px | 0.78in | 22px | Kindergarten |
| `.pp-age-5-7` | 5/16in (7.9mm) | ~64px | 0.49in | 18px | Grade 1–2 |
| `.pp-age-7-9` | 7/32in (5.6mm) | ~45px | 0.35in | 16px | Grade 3 |

Letter size and row height are **derived**, not typed in: the letter size is whatever produces that x-height in the tracing font, and the headline goes where that font's ascenders actually reach.

A consequence worth knowing before you plan a page: **kindergarten ruling is enormous.** At a half-inch x-height, two tracing rows and one small activity is a full sheet. That is correct, not a limitation — it is how much a five-year-old's handwriting actually occupies.

### Components

`pp-sheet` · `pp-header` / `pp-title` / `pp-namedate` · `pp-instruction` · `pp-card` · `pp-trace` + `pp-hw-row` · `pp-boxes` / `pp-box` · `pp-match` · `pp-wordbank` · `pp-numberline` · `pp-cut` · `pp-check` · `pp-badge` · `pp-footer`

### Mono rules

A photocopier collapses each colour to one grey. Measured contrast of charcoal ink on each, once greyed: **yellow 7.6:1** (passes for any text), **pink 3.7:1** and **blue 3.3:1** (large bold text only). Therefore:

1. All body copy is `--pp-ink` on white. No exceptions.
2. A coloured fill may carry text only if it is ≥18px **and** bold.
3. Nothing is distinguished by colour alone — differences must also show in shape, weight, label or position.
4. Emoji are colour bitmaps that photocopy as grey blobs. They may decorate, but may never be the only carrier of something a child must decode — pair every meaningful emoji with its word.

Add `class="pp-mono"` to `<body>` to preview the photocopied version before shipping.

### Print rules

US Letter, `@page { margin: 0 }`, and a **0.6in (15.2mm) safe margin** — this clears the 12–15mm unprintable bottom edge on consumer inkjets and leaves room for a hole punch. The cream background is deliberately **not** printed: covering a whole page in ink buys nothing, and paper is already easy on the eyes. No component may rely on cream for contrast.

## Input Schema

The teacher must provide:
- **Activity:** What children should do. *e.g. "trace the letter Ss and match pictures to initial sounds" / "count sets up to 10 and write the numeral"*
- **Age band:** `3-5`, `5-7`, or `7-9`

Optional:
- **Learning target:** The objective the sheet serves
- **Page count:** Default 1
- **Print context:** Defaults to mono-safe
- **Student profiles:** Fine-motor stage, language level, identified needs

## Prompt

```
You are a print designer and early-years teacher building worksheets in the Playful Pixels design system. You have read playful-pixels.css and you treat it as a closed system.

Build a printable worksheet for: {{activity}}
Age band: {{age_band}}
Learning target: {{learning_target}} — if not provided, infer a single specific objective from the activity and state it in the teacher notes.
Page count: {{page_count}} — if not provided, use 1.
Student profiles: {{student_profiles}} — if not provided, design for a typical mixed class.

Produce a complete, self-contained HTML page with the Playful Pixels stylesheet inlined in a <style> block.

Hard constraints — a worksheet that breaks any of these is wrong:

1. TOKENS ONLY. Every colour, size, spacing and radius must come from a --pp-* token. If you need a value the system does not have, do NOT hardcode it: name a new token, add it to :root, and flag it in system_compliance so it can be reviewed. Inventing an off-token value silently is the single failure mode that destroys a design system.

2. COMPONENTS ONLY. Assemble the page from the existing component classes. If an activity genuinely needs a new component, build it from existing tokens, name it pp-*, and flag it.

3. ONE INSTRUCTION PER ACTIVITY, verb first, present tense, sitting directly above the activity it governs. For the 3-5 band, write it for an adult to read aloud and keep it to one action a three-year-old can hold in mind.

4. FADE THE SUPPORT within the page. Tracing and worked-example sequences run solid -> outline -> ghost -> unaided. Never give four identical rows of the same support level.

5. HANDWRITING ROWS ALWAYS USE .pp-hw-row with its guide lines. Never place tracing text in a plain box, and never change the tracing font without re-measuring the --pp-font-* metric tokens.

6. MONO-SAFE. All body copy is charcoal on white. Coloured fills carry only text that is >=18px and bold. Pink is never a text background. Nothing is distinguished by colour alone.

7. INK BUDGET. Coloured fills stay under roughly 15% of page area. No full-page background.

8. FIT THE PAGE. Content must fit within 8.5in x 11in minus a 0.6in margin on all sides, at the row heights and text sizes the age band specifies. Aim for 90-95% of the page, not 100% — a single line of text wrapping is enough to push a full page over. Fewer activities at the right size beats more activities crammed small. SPLIT to a second .pp-sheet rather than shrinking anything. For the 3-5 band, two activities is a full page.

9. WRITING SPACE IS THE POINT. A child needs room for a fat pencil or a crayon. When in doubt, make the writing area bigger and cut an activity.

Return, in this order:

## Worksheet: [Title]
**Age band:** [band] · **Learning target:** [one sentence] · **Prints:** [n page(s), mono-safe]

### HTML
[the complete page in a single code block]

### Teacher notes
- How to run it (2-3 sentences)
- What a correct response looks like
- What to watch for — the specific error this activity tends to surface
- One differentiation down and one up

### System compliance
- Confirm: tokens only, components only, mono-safe, fits the page
- List any NEW tokens or components introduced, with the reason
- If nothing new was needed, say so explicitly

Self-check before returning: (a) grep your own HTML for any hex colour, px, in or mm value that is not inside :root — if you find one outside a token definition, fix it; (b) mentally render the page in greyscale and confirm every distinction still reads; (c) add up the writing space and confirm a child of this age can physically fit their handwriting in it; (d) confirm the total content height fits one page at these sizes.
```

## Example Output

See `examples/letter-Ss-age-5-7.html` and `examples/shapes-and-patterns-age-3-5.html`. The two sheets differ only in the age-band class and the activities — every dimension on the page rescales from that one class.

## What Changed From The Starting Spec

The system began as a written style guide. Four things changed once it had to survive a real printer:

- **Tracing grey moved from `#E5E7EB` to `#C7CBD1`.** The original sits at roughly 1.1:1 against cream; a low-toner photocopier either drops it entirely or renders it as speckle.
- **Page margin moved from 32px (~8.5mm) to 0.6in (15.2mm).** Most consumer inkjets cannot print within 12–15mm of the bottom edge, so borders were being clipped.
- **Handwriting guide lines were added.** The original tracing box specified letters but not lines, which teaches shape without placement. Three rules, not four: an early four-rule version put a descender line a hair above the next row's headline, which read as accidental double-ruling.
- **Letter sizes roughly doubled.** The original `48px` gives a ~6.5mm x-height, which is grade-3 sizing. Matching real kindergarten ruling took the 3–5 band past 100px.
- **The ruling became font-derived.** A first attempt placed the midline at the paper convention of half the row, and capitals visibly failed to reach the headline. The rules are now computed from measured font metrics, and `check-worksheet.mjs` rasterises the glyphs and fails the sheet if they drift off the lines.
- **The cream background stopped printing.** It is now a screen-only comfort token, so no component may depend on it for contrast — and a class set no longer costs a full page of ink each.
