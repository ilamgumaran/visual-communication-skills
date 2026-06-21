---
name: accessibility
description: >
  Make visuals usable by everyone, including people with low vision, color
  blindness, or who rely on screen readers. Use for any artifact that will be
  shared or published — it is a final gate, not an optional polish. Covers
  contrast ratios, color-independence, text alternatives, and motion.
family: foundations
status: authored
---

# Accessibility

> **In one line:** if some people can't perceive it, it didn't communicate — accessibility is just communication that doesn't leave people out.

## When this fits

- Anything shared, published, or presented to an audience you don't fully know.
- Charts, slides, diagrams, interfaces, documents — all of it.
- As the **final gate** before shipping (and ideally designed in from the start).

## When it doesn't (reach for these instead)

- Truly private throwaway sketches for yourself only. Even then, habits formed here are worth keeping.

## The partnership note

| The human brings | An AI partner brings |
|---|---|
| Judgment on alt-text meaning, what a figure is really *for* | Computing exact contrast ratios, simulating color-blindness, auditing every element systematically, never skipping the check under deadline |

## The craft

### Principles
1. **Contrast is non-negotiable.** Text needs a contrast ratio of at least **4.5:1** against its background (3:1 for large text ≥24px/18px-bold). UI elements and meaningful graphics need ≥3:1.
2. **Never rely on color alone.** Any meaning carried by color must *also* be carried by text, shape, pattern, or position. Test: does it survive grayscale?
3. **Every non-text element needs a text alternative.** Charts, diagrams, and images need alt text or a caption that conveys the *insight*, not just "a chart."
4. **Don't trap meaning in motion.** Animations should be skippable; nothing critical should require seeing motion. Respect `prefers-reduced-motion`.
5. **Size and spacing are accessibility too.** Tiny text and cramped touch targets exclude people. Minimum ~16px body on screen; ~44px touch targets.
6. **Order matters for screen readers.** Reading/tab order should follow visual order. In decks and docs, structure with real headings, not just big text.

### Process
1. **Contrast pass:** check every text/background and meaningful-graphic pair against the thresholds.
2. **Grayscale pass:** convert to grayscale — does all meaning survive? If not, add non-color encoding.
3. **Color-blind pass:** simulate deuteranopia/protanopia; confirm categories stay distinguishable.
4. **Alternative pass:** every chart/diagram/image gets alt text or a caption stating its point.
5. **Structure pass:** real headings, logical reading order, skippable motion.

### Recipes
- **Contrast quick-reference:** body text → aim 7:1 (AAA) when easy, 4.5:1 minimum (AA). Large text/UI → 3:1 minimum.
- **Color-independence recipe:** in a multi-line chart, add direct labels or distinct markers/dash patterns per line, not just color. In status indicators, pair color with an icon (✓ / ✕ / ⚠).
- **Alt-text recipe for a chart:** state the takeaway, not the encoding. Bad: "bar chart of sales." Good: "Sales rose 40% in Q3, the largest jump of the year."
- **Diagram accessibility:** since [diagrams-as-code](../../diagramming/diagrams-as-code/) is text, it's inherently more accessible — the source doubles as a description.

### Common mistakes
- **Light gray placeholder/label text:** fails contrast. Fix: darken to meet 4.5:1.
- **Red/green status with no icon:** Fix: add shape or label.
- **"Click the green button":** instruction depends on color. Fix: also name position/label.
- **Image of text:** screen readers can't read it. Fix: real text, or full alt text.
- **Treating it as a final-week task:** Fix: design in from the start — it's cheaper and better.

## Compose with

- **[color-and-contrast](../color-and-contrast/)** — these two are inseparable; apply together.
- **[typography](../typography/)** — minimum sizes and weight contrast.
- **[data-storytelling](../../data-visualization/data-storytelling/)** — alt text *is* the takeaway, so a clear story makes accessible alt text trivial.

## The test

Three checks: (1) every text pair passes 4.5:1; (2) the design survives grayscale with meaning intact; (3) every figure has a one-sentence alt that states its point. If all three pass, you've excluded no one.
