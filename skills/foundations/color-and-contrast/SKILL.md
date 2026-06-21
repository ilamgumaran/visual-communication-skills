---
name: color-and-contrast
description: >
  Use color with restraint and meaning so it guides attention and encodes
  information without overwhelming or misleading. Use when a design has too
  many colors, no clear accent, low contrast, or when you need a palette for
  a chart, deck, diagram, or interface.
family: foundations
status: authored
---

# Color & Contrast

> **In one line:** color is a spotlight, not paint — every color you add should *mean* something or it's noise.

## When this fits

- A design has too many colors and feels chaotic or carnival-like.
- There's no dominant color; nothing reads as the accent.
- You need a palette for a chart, diagram, slide template, or UI.

## When it doesn't (reach for these instead)

- Contrast for legibility/disability specifically → [accessibility](../accessibility/) (overlaps; use both).
- The problem is *which* data series to emphasize → [data-storytelling](../../data-visualization/data-storytelling/) decides; color executes.

## The partnership note

| The human brings | An AI partner brings |
|---|---|
| Brand, mood, cultural meaning, taste | Building a coherent palette from a seed color, checking contrast ratios, ensuring color-blind safety, applying the palette consistently everywhere |

## The craft

### Principles
1. **One dominant, one accent, the rest neutral.** Most designs need a single neutral base (grays), one primary color, and one accent for the thing that matters. That's it.
2. **Color encodes; it doesn't decorate.** Use color to group, to signal status, or to highlight the one thing. If a color carries no meaning, make it gray.
3. **60-30-10.** Roughly 60% dominant/neutral, 30% secondary, 10% accent. The accent is precious — spend it on the focal point only.
4. **Contrast creates emphasis.** A single saturated element on a muted field draws the eye instantly. Saturate everything and nothing stands out.
5. **Never encode meaning in hue alone.** ~8% of men can't distinguish red/green. Pair color with shape, label, or position (see [accessibility](../accessibility/)).
6. **Semantic colors are conventions.** Red = bad/stop, green = good/go, in most Western contexts — don't fight it without reason, and know it's not universal.

### Process
1. Start neutral: grayscale the whole design. Does hierarchy still work? (It should — color is the last layer.)
2. Choose one primary color (brand or purpose-driven).
3. Add one accent for the single most important element.
4. Derive a few tints/shades for states and grouping.
5. Check every foreground/background pair for contrast (see [accessibility](../accessibility/)).
6. Verify in grayscale and a color-blind simulator that meaning survives.

### Recipes
- **Categorical palette (charts):** use a proven color-blind-safe set (e.g. Okabe-Ito, ColorBrewer "Set2"). Max ~6 categories; beyond that, group or use position.
- **Sequential palette (low→high):** single hue, light→dark. Don't use a rainbow for ordered data — it implies false category boundaries.
- **Diverging palette (negative↔positive around a midpoint):** two hues meeting at a neutral middle (e.g. blue–white–red).
- **Highlight-one recipe:** mute every series to gray, color only the one you're discussing. The most underused, highest-impact data-color move.

### Common mistakes
- **Rainbow everything:** every element a different bright color. Fix: 60-30-10, mute the rest.
- **Color as the only signal:** Fix: add labels/shapes/position.
- **Low-contrast text** (gray on gray, light on white): Fix: check ratios, darken.
- **Rainbow for ordered data:** Fix: sequential single-hue ramp.
- **Pure black on pure white** for large areas: harsh. Fix: near-black (#1a1a1a) on off-white.

## Compose with

- **[accessibility](../accessibility/)** — contrast ratios and color-independence are mandatory, not optional.
- **[visual-hierarchy](../visual-hierarchy/)** — color is the *last* and most precious hierarchy lever.
- **[choosing-a-chart](../../data-visualization/choosing-a-chart/)** — palette type follows data type (categorical/sequential/diverging).

## The test

Convert to grayscale. If the design still works and the focal point still leads, your color is doing its job as a layer, not a crutch. Then re-add color and confirm it only *strengthens* what was already clear.
