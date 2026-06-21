# Skill Catalog

Every skill in the library, grouped by family. **This is the index, not the front door** — if you don't already know what you need, use the [recommendation engine](../recommend/recommendation-engine.md) instead. It meets you at your need; this catalog assumes you already know it.

**Status:** `authored` = ready to use · `planned` = scaffolded, contributions welcome (see [`_template/SKILL.md`](_template/SKILL.md)). *Every skill currently in the catalog is authored — the `planned` status remains for future additions.*

---

## Foundations — the cross-cutting layer

Used by almost every other skill. When "something looks off," it's usually here.

| Skill | What it's for | Status |
|---|---|---|
| [visual-hierarchy](foundations/visual-hierarchy/) | Make the eye land on the right thing first | authored |
| [layout-and-grids](foundations/layout-and-grids/) | Alignment and spacing that read as "professional" | authored |
| [typography](foundations/typography/) | Type that's readable and quietly confident | authored |
| [color-and-contrast](foundations/color-and-contrast/) | Restrained, meaningful, legible color | authored |
| [accessibility](foundations/accessibility/) | Works for everyone; never relies on color alone | authored |

## Diagramming — structure, flow, and systems

| Skill | What it's for | Status |
|---|---|---|
| [choosing-a-diagram](diagramming/choosing-a-diagram/) | Route to the right diagram type in 2 minutes | authored |
| [flowcharts](diagramming/flowcharts/) | Processes with steps, decisions, branches | authored |
| [architecture-diagrams](diagramming/architecture-diagrams/) | How software components connect and where boundaries are | authored |
| [sequence-diagrams](diagramming/sequence-diagrams/) | Interactions between parties over time | authored |
| [diagrams-as-code](diagramming/diagrams-as-code/) | Versionable, diffable diagrams (Mermaid/Graphviz/PlantUML) | authored |
| [entity-relationship](diagramming/entity-relationship/) | Data entities and their relationships | authored |
| [mind-maps-and-concept-maps](diagramming/mind-maps-and-concept-maps/) | Branching idea structures and concept linking | authored |

## Data visualization — numbers into insight

| Skill | What it's for | Status |
|---|---|---|
| [choosing-a-chart](data-visualization/choosing-a-chart/) | Pick the chart by the relationship in the data | authored |
| [data-storytelling](data-visualization/data-storytelling/) | Make a number land as a decision | authored |
| [dashboard-design](data-visualization/dashboard-design/) | Many metrics, monitored over time | authored |
| [infographics](data-visualization/infographics/) | Standalone, shareable visual explainers | authored |

## Presentations — decks and narrative

| Skill | What it's for | Status |
|---|---|---|
| [narrative-structure](presentations/narrative-structure/) | The arc that takes an audience somewhere | authored |
| [slide-design](presentations/slide-design/) | One idea per slide; headline = takeaway | authored |
| [executive-brief](presentations/executive-brief/) | Answer-first for senior, time-poor audiences | authored |
| [delivery-and-speaker-notes](presentations/delivery-and-speaker-notes/) | Speaking it so it lands live | authored |
| [poster-and-onepager](presentations/poster-and-onepager/) | Dense single-surface communication | authored |

## Drawing — freehand, UI, and visual thinking

| Skill | What it's for | Status |
|---|---|---|
| [wireframing](drawing/wireframing/) | Low-fidelity UI structure before pixels | authored |
| [sketchnoting](drawing/sketchnoting/) | Drawing to think and remember (no art skill needed) | authored |
| [ui-mockups](drawing/ui-mockups/) | Higher-fidelity interface design | authored |
| [freehand-illustration](drawing/freehand-illustration/) | Custom illustration and visual metaphor | authored |

---

## The shape of a skill

Every `SKILL.md` follows the same structure (see [`_template/SKILL.md`](_template/SKILL.md)):

1. **Frontmatter** — description + when-to-use trigger (human- and agent-readable)
2. **When this fits / when it doesn't**
3. **The partnership note** — human brings / AI partner brings
4. **The craft** — principles, process, recipes, common mistakes
5. **Compose with** — natural pairings
6. **The test** — did the message land?

---

## Adding a skill

A skill earns its place when it answers a *recurring need* no existing skill covers. Copy the template, fill every section, then register it in **three** places: this catalog, the [recommendation engine](../recommend/recommendation-engine.md), and the relevant `compose with` sections of related skills. See [`docs/composition.md`](../docs/composition.md).
