# diagrams/ — diagrams as data

Each `*.yaml` here is a **single source of truth** for a diagram. One spec renders to Mermaid, a crafted SVG/PNG, and an **editable PowerPoint** deck — and to any future format — via:

```sh
node scripts/diagram.mjs diagrams/library-map.yaml --format all
node scripts/diagram.mjs diagrams/library-map.yaml --persona executive --format pptx
```

Outputs go to `diagrams/build/` (git-ignored; regenerate any time).

- **Full guide & architecture:** [`docs/diagram-as-data.md`](../docs/diagram-as-data.md)
- **The engine:** [`lib/diagram/`](../lib/diagram/) — `model.mjs` (layout + theming), `theme.mjs` (styles, personas, objectives), `renderers/` (mermaid · svg · pptx)
- **Add a format:** one entry in [`lib/diagram/index.mjs`](../lib/diagram/index.mjs)

## Spec at a glance

```yaml
meta:   { id: my-diagram, title: "...", direction: TD }
canvas: { width: 960, padding: 40 }
layout: { rows: [[a], [b, c, d], [e]] }      # rows of centred nodes, top→bottom
nodes:
  a: { label: Start, shape: pill, style: ghost }
  b: { label: Step, sublabel: detail, style: step1, w: 190, h: 86 }
  e: { label: Done, shape: pill, style: success, at: { x: 700, y: 475 } }
edges:
  - { from: a, to: b }
  - { from: e, to: a, label: retry, style: back }
```

Shapes: `rect` · `pill` · `diamond` · `band`. Styles & personas live in the theme — see the guide.
