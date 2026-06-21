---
name: ui-mockups
description: >
  Produce higher-fidelity interface designs — real layout, type, color, and
  components — once structure is settled in wireframes. Use when moving from
  "what goes where" to "what it actually looks like and feels like to use."
family: drawing
status: authored
---

# UI Mockups

> **In one line:** the high-fidelity step *after* wireframes — real type, color, and components — done only once the structure is already agreed.

## When this fits

- Structure is settled (via [wireframing](../wireframing/)) and you're deciding the actual look and feel.
- Communicating a near-final interface to stakeholders or developers.
- Establishing or applying a design system / component library.

## When it doesn't (reach for these instead)

- Structure isn't settled yet → [wireframing](../wireframing/) first. Polishing an unvalidated layout is the most expensive mistake in UI work.
- Just capturing an idea fast → [sketchnoting](../sketchnoting/).
- Showing the flow *between* screens → [flowcharts](../../diagramming/flowcharts/).

## The partnership note

| The human brings | An AI partner brings |
|---|---|
| Brand, the feel the product should have, the taste call on "does this look right," which details users will care about | Applying the design system consistently across every screen, generating state variants (empty/loading/error), checking contrast and spacing, catching the one screen that drifted from the system |

## The craft

### Principles
1. **Climb the fidelity ladder deliberately.** Sketch → wireframe → mockup → prototype. Raise fidelity only once the rung below is *agreed*. Jumping to a polished mockup before structure is settled invites feedback on color when you needed feedback on layout — and guarantees rework.
2. **A mockup is the foundations made concrete.** Most of its quality is [layout-and-grids](../../foundations/layout-and-grids/) + [typography](../../foundations/typography/) + [color-and-contrast](../../foundations/color-and-contrast/) + [visual-hierarchy](../../foundations/visual-hierarchy/) applied to an interface. If those are right, the mockup is most of the way there.
3. **Design the states, not just the screen.** Every screen is really five: default, **empty** (no data yet), **loading**, **error**, **success**. Shipping only the happy path is the classic gap between a pretty mockup and a usable product.
4. **Use a system, not one-off pixels.** Real interfaces are built from reusable components (buttons, inputs, cards) with consistent spacing, type, and color tokens. Designing components once and reusing them is what makes a product feel coherent — and what an AI partner enforces tirelessly.
5. **Accessibility is part of fidelity, not a later audit.** "High fidelity" that fails contrast or has no visible focus state isn't high fidelity — it's high *decoration*. Real contrast, real focus rings, real touch targets (see [accessibility](../../foundations/accessibility/)).
6. **Mockups communicate; prototypes prove.** A static mockup shows look; if interaction or flow is the question, move to a clickable prototype. Don't expect a still image to answer a motion question.

### Process
1. Confirm the **wireframe is agreed** (structure, primary action, flow). Don't start otherwise.
2. Establish or adopt the **design system**: type scale, color tokens, spacing scale, core components.
3. Apply it to the wireframe's blocks — real type, color, components — keeping the **one primary action** dominant.
4. Design the **five states** for each meaningful screen.
5. Run the **accessibility pass** (contrast, focus, target size).
6. If the open question is interaction, **promote to a prototype**.

### Recipes
- **Token-first:** define spacing (e.g. 4/8/16/24), type scale, and a restrained palette *once*, then build every screen from them. Consistency comes free.
- **State matrix:** for each key screen, make a small grid — columns default/empty/loading/error/success — and fill it. Missing cells are missing designs.
- **Component reuse:** if you've styled a button twice differently, you have a bug. Style it once; reuse.
- **Real content, not lorem ipsum:** mock with realistic text lengths and edge cases (very long names, empty fields). Lorem ipsum hides layout breakages.

### Common mistakes
- **High fidelity too early:** Fix: validate structure in [wireframing](../wireframing/) first.
- **Only the happy path:** Fix: design the five states.
- **Inconsistent one-off styling:** Fix: a design system with reused components.
- **Lorem ipsum hiding breakage:** Fix: realistic content and edge cases.
- **Inaccessible "polish":** low contrast, no focus state. Fix: bake accessibility into fidelity.
- **Expecting a still to answer a motion question:** Fix: prototype the interaction.

## Compose with

- **[wireframing](../wireframing/)** — the required prior step; the structure a mockup makes concrete.
- **The foundations** — a mockup is largely the foundations applied to a UI.
- **[accessibility](../../foundations/accessibility/)** — part of fidelity, not an afterthought.

## The test

Show the mockup — including its empty and error states — to someone and ask them to describe what they'd do, and what happens when something goes wrong. If the look reads as intentional *and* the unhappy paths are designed, it's a real mockup. If they can only react to the happy screen, you've designed a picture, not an interface.
