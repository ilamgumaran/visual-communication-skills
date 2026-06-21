# Worked Example — Wireframing a Feature Screen

**The need (in the maker's words):** *"We're adding a 'sharing' feature. Design keeps jumping to colors and fonts in the first meeting, and we end up arguing about button shades before we've agreed what's even on the screen. Then we rebuild it twice."*

The waste is diagnosable: **high fidelity too early** pulls feedback toward decoration before structure is settled. The fix is to deliberately stay *low*-fidelity until the layout and flow are agreed. Here's the path.

---

## Step 1 — The three questions

1. **Audience:** the product + eng team in a working session, and soon the users of the feature. Internally, they need to agree on *structure*; the gray boxes are for them.
2. **The one takeaway:** *"Sharing is one primary action — 'Share' — that opens a simple choose-who-then-send flow; everything else on the screen is secondary."* (Naming the single primary action is the whole job.)
3. **Medium:** a screen (mobile), but right now a low-fidelity wireframe for a working session — not a pixel comp.

> **Partnership note:** the human owns the user need and the call that "Share" is *the* primary action. The AI partner can generate layout options and name standard patterns, but which action is primary for *this* product is a judgment of significance.

## Step 2 — Ask the recommendation engine

Need: *"get an idea out of my head, fast"* + *designing a screen.* The engine routes to **The Fast Thinker** plus the structural foundations:

- **[wireframing](../skills/drawing/wireframing/)** (lead — low fidelity on purpose)
- **[visual-hierarchy](../skills/foundations/visual-hierarchy/)** (make the one primary action dominant)
- **[layout-and-grids](../skills/foundations/layout-and-grids/)** (align the blocks)
- **[flowcharts](../skills/diagramming/flowcharts/)** (the flow *between* screens — where most UI bugs hide)

## Step 3 — Compose the skills

### 3a. Low-fidelity structure ([wireframing](../skills/drawing/wireframing/))

Box-and-label, deliberately ugly so feedback stays on structure. One **primary action**, everything else demoted:

```
┌─────────────────────────────┐
│  ‹ Back        Share         │   ← screen title
├─────────────────────────────┤
│  [ Document preview        ] │   secondary: context
│                              │
│  Share with                  │   section label
│  [ ◎ Search people / email ] │   input (the real first step)
│  [ ✓ Alex Chen             ] │   selected recipients
│  [ ✓ Dana Lee              ] │
│                              │
│  Permission  [ Can view  ▾ ] │   secondary control
│                              │
│  ┌─────────────────────────┐ │
│  │      ▓▓ SHARE ▓▓         │ │   ← PRIMARY ACTION (dominant)
│  └─────────────────────────┘ │
└─────────────────────────────┘
```

### 3b. One thing leads ([visual-hierarchy](../skills/foundations/visual-hierarchy/))

The **Share** button is the single focal point — biggest, boxed, bottom-anchored where the thumb lands. The permission dropdown and preview are deliberately quiet. If two controls competed for "primary," the screen would stall the user; here the squint test leaves only one thing standing.

### 3c. Align the blocks ([layout-and-grids](../skills/foundations/layout-and-grids/))

Everything snaps to one column with consistent spacing; the recipient rows group tightly (proximity = they belong together), separated from the permission control by a larger gap. Even in gray boxes, alignment is what will read as "intentional."

### 3d. Wire the flow, not just the screen ([flowcharts](../skills/diagramming/flowcharts/))

Most sharing bugs live *between* screens — and in the unhappy paths. Sketch them now:

```mermaid
flowchart TD
    A([Tap Share]) --> B[Choose recipients]
    B --> C{At least one recipient?}
    C -- No --> B
    C -- Yes --> D[Set permission]
    D --> E[Tap SHARE]
    E --> F{Send succeeds?}
    F -- No --> G[Show error, keep selections]
    G --> E
    F -- Yes --> H([Confirmation + close])
```

> Designing the empty state (no recipients yet), the error state (send fails — keep their selections!), and the success state *now*, in gray, costs minutes. Discovering them in code costs the two rebuilds the maker complained about.

> **Partnership note:** the AI partner generated layout variants, named the standard patterns (search-to-add recipients, permission dropdown), and flagged the missing error/empty states. The human picked the arrangement that felt right for the product and confirmed "Share" as the one primary action. Generation and pattern-memory from one side; taste and the primary-action call from the other.

## Step 4 — The test

Show the wireframe **and** the flow to someone who's never seen the feature. Ask them to point to *"how you'd share this with one person"* — and *"what happens if sending fails?"* If they trace the path and find the primary action without your narration, the structure is right. **Only now** does visual design (real type, color, components — the [ui-mockups](../skills/drawing/ui-mockups/) step) begin, on a structure that won't need rebuilding.

**Outcome:** the feature shipped once instead of three times. Staying low-fidelity kept the working session on *what goes where and why* until it was settled — which is the entire reason wireframes are gray.
