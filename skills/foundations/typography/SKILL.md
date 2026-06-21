---
name: typography
description: >
  Choose and set type so it is effortless to read and quietly reinforces
  hierarchy and tone. Use when text feels hard to read, when a design uses
  too many fonts/sizes, when setting body text or headings, or as part of any
  polish pass.
family: foundations
status: authored
---

# Typography

> **In one line:** good type is invisible — it gets the words into the reader's head without the reader noticing the letters.

## When this fits

- Text is tiring or hard to read; lines are too long or too cramped.
- A design uses several fonts or many sizes and looks chaotic.
- You're setting headings/body for a deck, doc, or interface.

## When it doesn't (reach for these instead)

- The *words* aren't working → that's writing, not typography.
- The issue is color contrast on text → [color-and-contrast](../color-and-contrast/) + [accessibility](../accessibility/).

## The partnership note

| The human brings | An AI partner brings |
|---|---|
| Tone judgment (serious? friendly? technical?), brand fit | Pairing fonts safely, building a consistent type scale, enforcing it across every screen, flagging readability and contrast issues |

## The craft

### Principles
1. **Two fonts is plenty; one is fine.** A single well-chosen family with weights covers almost everything. Add a second only for deliberate contrast (e.g. display heading + neutral body).
2. **Establish a type scale.** A small set of sizes in a consistent ratio (e.g. 12, 14, 16, 20, 28, 40) creates rhythm. Random sizes create noise.
3. **Line length 45–75 characters.** Too long and the eye loses its place; too short and rhythm breaks. ~66 is the sweet spot.
4. **Line height ~1.4–1.6 for body.** Tight leading suffocates text; loose leading disconnects it. Headings can be tighter.
5. **Contrast through weight and size, not many fonts.** Bold vs. regular and big vs. small carry hierarchy. Reserve italics for emphasis, not paragraphs.
6. **Left-align body text.** Justified text creates rivers of whitespace; centered body is hard to read. Left-align for anything longer than a line or two.

### Process
1. Pick a body font first (legibility is the priority). Choose size for the medium.
2. Set line length and line height for comfortable reading.
3. Build the scale: body, then derive headings by ratio.
4. Assign weights to hierarchy tiers (see [visual-hierarchy](../visual-hierarchy/)).
5. Check contrast of every text/background pair (see [accessibility](../accessibility/)).

### Recipes
- **Safe pairing:** one neutral sans (Inter, Helvetica, system-ui) for everything; add weights for hierarchy. Done.
- **Modular scale:** start at body (16px) and multiply by ~1.25–1.33 per step up. Predictable, harmonious sizes.
- **Slide type:** body text on projected slides should be ≥24pt; headlines much larger. If you need <20pt to fit, you have too much text — cut, don't shrink.
- **Numbers in tables:** use tabular (monospaced) figures so digits align in columns.

### Common mistakes
- **Font soup:** 4+ fonts. Fix: cut to one or two.
- **Size soup:** a dozen ad-hoc sizes. Fix: adopt a scale.
- **Tiny text to fit content:** shrinking type to cram. Fix: cut content (see [slide-design](../../presentations/slide-design/)).
- **All caps for long text:** kills readability. Fix: caps only for short labels.
- **Centered paragraphs / justified columns:** Fix: left-align body.

## Compose with

- **[visual-hierarchy](../visual-hierarchy/)** — type size/weight is the primary hierarchy lever.
- **[layout-and-grids](../layout-and-grids/)** — a baseline grid keeps line rhythm even.
- **[accessibility](../accessibility/)** — minimum sizes and contrast for text.

## The test

Read the body text at arm's length (or actual viewing distance) for 20 seconds. If you notice the letters, the fatigue, or the line breaks before the meaning — fix the type. Good typography disappears.
