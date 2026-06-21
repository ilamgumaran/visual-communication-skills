---
name: wireframing
description: >
  Sketch the structure of a screen or interface at low fidelity to decide
  layout, hierarchy, and flow before investing in visual design. Use when
  designing a UI, app flow, or page, and when you need to align on structure
  fast and cheaply.
family: drawing
status: authored
---

# Wireframing

> **In one line:** decide *what goes where and why* in gray boxes, before anyone argues about color — low fidelity on purpose.

## When this fits

- Designing a screen, page, app flow, or feature UI.
- Aligning a team on structure before visual design or build.
- Exploring several layouts quickly and cheaply.

## When it doesn't (reach for these instead)

- Final visual design / pixel-level polish → high-fidelity mockups (planned skill) or a design tool.
- A *process* rather than a screen → [flowcharts](../../diagramming/flowcharts/).
- Capturing ideas/notes freehand → [sketchnoting](../sketchnoting/).

## The partnership note

| The human brings | An AI partner brings |
|---|---|
| User needs, the key task, taste for what feels usable | Generating layout variants, naming the standard UI patterns, checking the flow has no dead ends, keeping fidelity deliberately low |

## The craft

### Principles
1. **Low fidelity is the feature, not a limitation.** Gray boxes, placeholder text, no color or real images. Low fidelity keeps feedback on *structure and flow* — the moment it looks finished, people critique colors and stop questioning the layout.
2. **Structure before style.** Decide hierarchy, grouping, and flow first. What's the one primary action on this screen? Everything else is secondary.
3. **Content blocks, not decoration.** Represent real content types — heading, body, image, input, button, list — as labeled boxes. The arrangement *is* the deliverable.
4. **One primary action per screen.** Make the main thing the user should do obvious and dominant (see [visual-hierarchy](../../foundations/visual-hierarchy/)). Competing primary buttons = a confused user.
5. **Wireframe the flow, not just screens.** Most UI problems live *between* screens. Sketch the sequence: where does each action lead? Show empty, loading, and error states, not just the happy one.
6. **Use known patterns.** Don't reinvent navigation, forms, or lists. Reach for conventions users already know; spend novelty only where it adds real value.

### Process
1. Identify the screen's **primary task** and user.
2. List the **content blocks** needed for that task; cut the rest.
3. Rough out **2–3 layout options** fast (paper or boxes). Don't polish.
4. Pick one; arrange blocks by hierarchy; mark the **primary action**.
5. Wire the **flow**: connect each action to its next screen; add empty/error/loading states.
6. Get feedback on structure; iterate before any visual design.

### Recipes
- **Box-and-label:** every element is a rectangle with a text label ("[ Search input ]", "[ Primary CTA: Buy ]"). Crosses for images, horizontal lines for text. Instantly readable, obviously unfinished.
- **Three-layout sprint:** force yourself to sketch three different arrangements before choosing. The first idea is rarely the best.
- **Fidelity ladder:** paper sketch → digital wireframe → mockup → prototype. Climb one rung only after the current one is agreed. Don't skip to high fidelity.
- **State checklist per screen:** default, empty, loading, error, success. Wireframe the ones that matter.

### Common mistakes
- **Too much fidelity too early:** real colors/fonts invite the wrong feedback. Fix: keep it gray and rough.
- **Screens without flow:** isolated pages, no connections. Fix: wire the transitions.
- **No primary action:** three equal buttons. Fix: one dominant action per screen.
- **Only the happy path:** Fix: include empty and error states.
- **Reinventing patterns:** custom navigation for its own sake. Fix: use conventions.
- **Falling in love with the first layout:** Fix: the three-layout sprint.

## Compose with

- **[layout-and-grids](../../foundations/layout-and-grids/)** + **[visual-hierarchy](../../foundations/visual-hierarchy/)** — wireframing is these foundations applied to interfaces.
- **[flowcharts](../../diagramming/flowcharts/)** — for the broader user-journey logic between screens.
- **[sketchnoting](../sketchnoting/)** — the freehand drawing fundamentals that make wireframing fast.

## The test

Show the wireframe (and flow) to someone unfamiliar and ask them to point to "how you'd do [the primary task]." If they find the path and the main action without your narration, the structure works — now, and only now, add visual design.
