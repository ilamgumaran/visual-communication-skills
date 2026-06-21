---
name: choosing-a-diagram
description: >
  Route to the correct diagram type in about two minutes by naming the
  relationship you need to show. Use when you know you need "a diagram" but
  aren't sure which kind, or when a diagram isn't landing and the type might
  be wrong.
family: diagramming
status: authored
---

# Choosing a Diagram

> **In one line:** the relationship you're trying to show picks the diagram — not the other way around.

## When this fits

- You need to explain something visually but don't know which diagram type.
- A diagram you made isn't landing and you suspect the form is wrong.
- You're tempted to reach for the diagram you always use (often a mistake).

## When it doesn't (reach for these instead)

- You already know the type → go straight to that skill.
- It's *numbers*, not structure → [choosing-a-chart](../../data-visualization/choosing-a-chart/).

## The partnership note

| The human brings | An AI partner brings |
|---|---|
| Knowing the real subject and audience | Mapping the relationship to the right type, generating a first draft in [diagrams-as-code](../diagrams-as-code/) so you can react to something concrete |

## The craft

### Principles
1. **Name the relationship first.** Don't ask "what diagram?" Ask "what am I showing — flow, structure, interaction, hierarchy, data shape, or change over time?"
2. **One diagram, one relationship.** If you're showing two relationships, you probably need two diagrams. Cramming them creates the unreadable "everything diagram."
3. **Match your audience's fluency.** Engineers read sequence and ER diagrams natively; a general audience may need a simpler flow or a sketch.

### Process — the router
Answer the first question that matches:

| What are you showing? | Use | Skill |
|---|---|---|
| A **process**: steps, decisions, branches | Flowchart | [flowcharts](../flowcharts/) |
| **Components** of a system and how they connect | Architecture diagram | [architecture-diagrams](../architecture-diagrams/) |
| **Messages between parties over time** | Sequence diagram | [sequence-diagrams](../sequence-diagrams/) |
| **Data entities** and their relationships | ER diagram | [entity-relationship](../entity-relationship/) |
| A **hierarchy / containment / breakdown** | Tree or nested boxes | [flowcharts](../flowcharts/) (tree layout) |
| **Branching ideas** from a center | Mind map | [mind-maps-and-concept-maps](../mind-maps-and-concept-maps/) |
| **States** and transitions between them | State diagram | [diagrams-as-code](../diagrams-as-code/) (Mermaid `stateDiagram`) |
| **Steps over time / a roadmap** | Timeline / Gantt | [diagrams-as-code](../diagrams-as-code/) |
| **Numbers / quantities** | Not a diagram — a chart | [choosing-a-chart](../../data-visualization/choosing-a-chart/) |

### Recipes
- **The "and then / talks to / contains" test:** if your nodes relate by *"and then"* → flowchart; by *"talks to / depends on"* → architecture; by *"sends a message to, then waits"* → sequence; by *"contains / is a kind of"* → tree/ER.
- **Two-relationship smell:** if you keep adding a different *kind* of arrow, split into two diagrams.

### Common mistakes
- **Defaulting to the flowchart for everything** — flow is for processes, not for structure or interaction.
- **The everything-diagram** — every box and every relationship on one canvas. Fix: one relationship per diagram, linked by a short narrative.
- **Diagram for numbers** — using boxes when a chart would reveal magnitude. Fix: switch to data-viz.

## Compose with

- **[diagrams-as-code](../diagrams-as-code/)** — once routed, draft it as code so it's versionable.
- **[visual-hierarchy](../../foundations/visual-hierarchy/)** — make the most important node/path lead.

## The test

Say the diagram's job in one sentence: "This shows how X ____ Y." If the blank is a single verb-relationship (flows to / contains / messages / depends on), you've chosen right. If you need two verbs, you need two diagrams.
