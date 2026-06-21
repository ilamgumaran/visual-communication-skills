---
name: visual-hierarchy
description: >
  Control the order in which a viewer's eye moves through a visual, so the
  most important thing is seen first and the structure is obvious without
  reading. Use when a design feels "busy", "flat", or "off" and you can't say
  why; when everything competes for attention; or before any final polish pass.
family: foundations
status: authored
---

# Visual Hierarchy

> **In one line:** decide what gets looked at first, second, third — then make the design obey that decision.

## When this fits

- A slide, diagram, chart, or page feels cluttered and nothing leads.
- A stakeholder says "it looks busy / amateur / off" and can't articulate why.
- You're starting a polish pass — hierarchy is the first thing to fix.

## When it doesn't (reach for these instead)

- The *content/point* is unclear → fix the message first ([narrative-structure](../../presentations/narrative-structure/), [data-storytelling](../../data-visualization/data-storytelling/)). Hierarchy organizes a clear point; it can't create one.
- Alignment/spacing specifically → [layout-and-grids](../layout-and-grids/).

## The partnership note

| The human brings | An AI partner brings |
|---|---|
| Which element *deserves* to be first (the judgment of importance) | Spotting every element fighting for attention, proposing a consistent emphasis scale, checking it holds across many screens |

## The craft

### Principles
1. **Hierarchy is a decision, not a side effect.** Before designing, rank your elements: primary, secondary, tertiary. If everything is bold, nothing is.
2. **The eye is drawn to contrast, size, and isolation.** Big, dark, colorful, or surrounded-by-space = seen first. Use these deliberately; spend them sparingly.
3. **One focal point per view.** A second equal focal point halves the first. Demote everything that isn't the one thing.
4. **Whitespace is an active tool, not leftover.** Space around an element promotes it. Crowding demotes.
5. **Squint test.** Blur your eyes (or your design). What still stands out? That's your real hierarchy — and it's often not what you intended.

### Process
1. List every element in the view.
2. Rank each: primary (1), secondary (2), tertiary (3). Be strict — few primaries.
3. Assign emphasis to match rank using **size → weight → color → space** (in that order of strength).
4. Run the squint test. Fix mismatches between intended rank and what pops.
5. Remove or mute anything that pops but shouldn't.

### Recipes
- **The 1-2-3 scale:** primary = largest + boldest + (optional) accent color; secondary = medium, normal weight, neutral; tertiary = small, light gray. Three tiers, no more.
- **De-emphasize, don't add:** to make X stand out, first try *muting everything else* (gray it, shrink it) before making X louder. Quieter is usually better than louder.
- **Slide headline test:** the headline should be the single largest text and state the takeaway. If the logo or footer competes, shrink them.

### Common mistakes
- **Everything emphasized** → nothing leads. Fix: enforce the 1-2-3 scale.
- **Emphasis by addition** (more colors, more boxes, more bold) → noise. Fix: emphasize by subtraction.
- **Fighting focal points** → split attention. Fix: pick one; demote the rest.
- **Hierarchy by color alone** → fails the squint test and accessibility. Fix: lead with size and space; color last (see [accessibility](../accessibility/)).

## Compose with

- **[layout-and-grids](../layout-and-grids/)** — hierarchy decides *what* leads; grids place it cleanly.
- **[typography](../typography/)** — type size/weight is your primary hierarchy lever.
- **[color-and-contrast](../color-and-contrast/)** — color is the *last* hierarchy lever, not the first.

## The test

Show it for 3 seconds, then hide it. Ask: "What did you see first? What was the point?" If the answers match your intended primary element and takeaway, the hierarchy works.
