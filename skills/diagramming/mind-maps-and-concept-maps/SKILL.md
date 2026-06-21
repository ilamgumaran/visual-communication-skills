---
name: mind-maps-and-concept-maps
description: >
  Capture branching ideas from a central topic (mind map) or link concepts with
  labeled relationships (concept map). Use for brainstorming, structuring
  thinking, and showing how ideas connect.
family: diagramming
status: planned
---

# Mind Maps & Concept Maps

> **In one line:** mind maps branch ideas out from a center; concept maps link ideas with labeled relationships — both make thinking visible.

> **🚧 Status: planned.** Scaffolded, not yet fully authored. **Contributions welcome** — see the [template](../../_template/SKILL.md) and register additions in the [catalog](../../README.md).

## When this fits

- Brainstorming or structuring thinking around a central topic.
- Showing how many concepts interconnect (concept map, with labeled links).
- Early-stage exploration before a structure is settled.

## When it doesn't (reach for these instead)

- A linear process with decisions → [flowcharts](../flowcharts/).
- Drawing-to-remember from a talk → [sketchnoting](../../drawing/sketchnoting/) (closely related; often the better starting point).
- Strict hierarchy/containment → a tree.

## The shape it will take

- **Mind map:** one central node, branches radiating out, sub-branches; great for *divergent* thinking and recall.
- **Concept map:** nodes connected by **labeled** links ("causes", "is part of", "requires"); great for *showing understanding* of how a domain fits together.
- **Principle:** the labels on the links carry as much meaning as the nodes — an unlabeled web is just clutter.

## Meanwhile — use this

For now, [sketchnoting](../../drawing/sketchnoting/) covers freehand idea-mapping, and Mermaid has basic mindmap support via [diagrams-as-code](../diagrams-as-code/):

```mermaid
mindmap
  root((Launch plan))
    Product
      Onboarding
      Pricing
    Marketing
      Content
      Partnerships
```

## Compose with

- **[sketchnoting](../../drawing/sketchnoting/)** — the freehand sibling; the same five-shape confidence applies.
- **[visual-hierarchy](../../foundations/visual-hierarchy/)** — size and centrality show importance.
