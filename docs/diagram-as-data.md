# Diagram as Data

*A diagram is **data**, not a drawing. Hold the content and intent in one declarative source, and render it to whatever a given mind or tool needs — Mermaid for a machine, a crafted image for a human eye, an **editable PowerPoint** for someone who needs to move the boxes themselves. Add a new format later without touching the source.*

This is the [two-renderings principle](two-renderings-for-two-minds.md) generalized: not two renderings, but *N* — from one truth.

---

## The pipeline

```
diagrams/<name>.yaml        the SOURCE OF TRUTH (content + intent)
        │
        ▼
   lib/diagram/model.mjs     the MODEL — resolves theme + persona/objective into
        │                    concrete styles, lays out nodes, routes edges
        ▼
   renderers/                pluggable EMITTERS, each consuming the same model
   ├── mermaid.mjs  →  .mmd   (inorganic: auto-laid, diff-able, exact)
   ├── svg.mjs      →  .svg   (organic: crafted, symmetric, soft elevation)  →  .png
   └── pptx.mjs     →  .pptx  (editable: native PowerPoint shapes you can drag)
```

```sh
node scripts/diagram.mjs diagrams/library-map.yaml --format all
node scripts/diagram.mjs diagrams/library-map.yaml --persona executive --format pptx
node scripts/diagram.mjs diagrams/library-map.yaml --persona engineer --objective report
```

Outputs land in `diagrams/build/` (git-ignored — regenerate any time).

## Layer 1 — the spec (a small YAML DSL)

A diagram is **nodes**, **edges**, a **layout**, and a reference to styling. Content only — never colours or coordinates inline (those belong to the theme), except the optional freeform `at:` escape hatch.

```yaml
meta:   { id: library-map, title: "...", kicker: "...", direction: TD }
canvas: { width: 960, padding: 40 }
layout:
  rows:                      # rows of horizontally-centred nodes, top to bottom
    - [need]
    - [meaning, form, polish]
nodes:
  need:   { label: Your need, shape: pill, style: ghost }
  form:   { label: FORM, sublabel: "diagram · chart · slide", style: step2, w: 190, h: 86 }
  landed: { label: "It landed ✓", shape: pill, style: success, at: { x: 700, y: 475 } }
edges:
  - { from: need, to: engine }
  - { from: test, to: engine, label: "not yet", style: back }   # routes around the side
```

**Shapes:** `rect` · `pill` · `diamond` · `band`. **Layout** is deterministic (rows), with `at: {x,y}` for precise placement. Edges route themselves — vertical, horizontal, or an elbow around the left for back-edges.

## Layer 2 — theme + templating (the *art*, and the *who/why*)

All styling lives in [`lib/diagram/theme.mjs`](../lib/diagram/theme.mjs): a base theme of named node/edge styles, plus **persona** and **objective** templates that override it. The same spec re-renders for a different reader without edits — this is "templating based on persons and objective."

| Persona | Feel | | Objective | Effect |
|---|---|---|---|---|
| `default` | the house style | | `explain` | neutral, balanced |
| `executive` | bigger type, one calm corporate accent, more air | | `persuade` | pushes the focal element |
| `engineer` | tighter, monospaced detail labels | | `report` | compact, denser |

```sh
# same diagram, three audiences:
node scripts/diagram.mjs diagrams/library-map.yaml --persona default
node scripts/diagram.mjs diagrams/library-map.yaml --persona executive
node scripts/diagram.mjs diagrams/library-map.yaml --persona engineer --objective report
```

Personas can override the accent colour, font family, font scale, ink, and whether detail labels are monospaced. Adding a persona is a few lines; objectives likewise.

## Layer 3 — editable PowerPoint

The `.pptx` renderer emits **native OOXML shapes** — `roundRect`, `diamond`, connector `line`s with real arrowheads, and editable text runs. Open it in PowerPoint or Keynote or Google Slides and **drag the boxes, retype the labels, restyle**. Nothing is a flattened image. This is the difference between "a picture of a diagram in a slide" and "a diagram you can keep working on."

## Extensibility — the whole point

Adding a format is **one entry** in the registry ([`lib/diagram/index.mjs`](../lib/diagram/index.mjs)):

```js
export const RENDERERS = {
  mermaid: { ext: "mmd",  kind: "text", render: (m) => toMermaid(m) },
  svg:     { ext: "svg",  kind: "text", render: (m) => toSvg(m) },
  pptx:    { ext: "pptx", kind: "file", render: (m, out) => toPptx(m, out) },
  // drawio:  { ext: "drawio", kind: "text", render: (m) => toDrawio(m) },   ← add here
  // dot:     { ext: "dot",    kind: "text", render: (m) => toGraphviz(m) },  ← or here
};
```

A renderer is a pure function `model → output`. It never re-implements layout or theming — those are solved once, in the model. So Graphviz DOT, draw.io XML, an HTML/Canvas widget, LaTeX/TikZ, or a format nobody's thought of yet all slot in the same way. **One source of truth; any number of renderings.**

## Why this lives here

This is the library's thesis as working software: organic and inorganic minds comprehend differently, so serve each the rendering it reads best — *from one shared truth*, never hand-maintained in parallel. It scales (add formats, add personas), it stays honest (the source is the source), and it makes the most human-friendly output — an editable deck — a first-class citizen alongside the most machine-friendly one.

*Source of truth and craft, finally reconciled: the diagram is data **and** it can be beautiful, because beauty is just one more renderer.*
