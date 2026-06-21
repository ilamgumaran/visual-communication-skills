---
name: mind-maps-and-concept-maps
description: >
  Capture branching ideas radiating from a central topic (mind map) or link
  concepts with labeled relationships (concept map) to make thinking visible.
  Use for brainstorming, structuring a domain, and showing how ideas connect.
family: diagramming
status: authored
---

# Mind Maps & Concept Maps

> **In one line:** mind maps branch ideas out from a center to *generate*; concept maps link ideas with labeled relationships to *show understanding*.

## When this fits

- Brainstorming or structuring thinking around a central topic (mind map).
- Showing how many concepts interconnect, with named links (concept map).
- Early-stage exploration before a structure is settled; planning; study.

## When it doesn't (reach for these instead)

- A linear process with decisions → [flowcharts](../flowcharts/).
- Data entities and cardinality → [entity-relationship](../entity-relationship/).
- Drawing-to-remember from a talk, freehand → [sketchnoting](../../drawing/sketchnoting/) (closely related; often the better start).
- Strict containment hierarchy → a plain tree.

## The partnership note

| The human brings | An AI partner brings |
|---|---|
| The seed topic, judgment of which branches matter, the real relationships in a domain | Rapidly expanding branches you hadn't considered, proposing the *labels* on concept-map links, reorganizing a sprawl into a clean structure, spotting duplicate or missing nodes |

## The craft

### Principles
1. **Know which tool you're using — they're different jobs.** A **mind map** is one central node with branches radiating outward; it's for *divergent generation* and recall (one "owner" idea, many children). A **concept map** is a network of nodes connected by **labeled** links ("causes", "is part of", "requires"); it's for *showing how a domain fits together*. Don't blur them.
2. **In a concept map, the labels carry the meaning.** An unlabeled web of connected boxes is just clutter. "Photosynthesis → *produces* → glucose" teaches; "Photosynthesis — glucose" does not. The verbs on the links are the understanding.
3. **One center, radiating outward (mind map).** Start from the middle, branch to main themes, then sub-branches. Keep each node a word or short phrase, not a sentence — nodes are handles for ideas, not the ideas themselves.
4. **Hierarchy by position and size.** Central and large = important; peripheral and small = detail. The structure should be readable at a glance before any reading (the same [visual-hierarchy](../../foundations/visual-hierarchy/) ideas).
5. **Diverge first, organize second.** Mind mapping is most valuable when you let branches sprawl without judging, *then* prune and regroup. Editing while generating kills the generation.
6. **Cross-links are where insight lives.** In a rich map, the connections *between* branches (not just within them) often reveal the non-obvious relationship — the reason to map at all.

### Process
1. Place the **central topic** (mind map) or list the **key concepts** (concept map).
2. **Mind map:** branch to main themes, then sub-branches — generate freely, don't edit yet.
   **Concept map:** draw links between related concepts and **label every link** with a verb/relationship.
3. **Prune and regroup**: merge duplicates, cut noise, cluster related branches.
4. **Add cross-links** between branches/clusters where a real relationship exists; label them.
5. **Emphasize** the few load-bearing nodes with size/position.

### Recipes
Mermaid mindmap (see [diagrams-as-code](../diagrams-as-code/)):
```mermaid
mindmap
  root((Launch plan))
    Product
      Onboarding
      Pricing
    Marketing
      Content
      Partnerships
    Ops
      Support
      Logistics
```
- **Radial layout for mind maps:** central node, themes at 12/3/6/9 o'clock, sub-branches outward — keeps a big map navigable.
- **Label-every-link rule for concept maps:** before you call a concept map done, check that *every* connecting line has a verb. Unlabeled lines are unfinished thoughts.
- **Two-color discipline:** one color for nodes, one accent for the few cross-links or key nodes — more colors slow reading (see [color-and-contrast](../../foundations/color-and-contrast/)).
- **Diverge-then-converge sessions:** set a timer for pure generation (no pruning), then a second pass for organizing. Separating the modes makes both better.

### Common mistakes
- **Unlabeled concept-map links:** a meaningless web. Fix: a verb on every line.
- **Sentences as nodes:** Fix: words/short phrases; nodes are handles.
- **Editing while generating:** Fix: diverge first, organize second.
- **No cross-links:** isolated branches missing the real insight. Fix: connect across branches where relationships exist.
- **Mind map where you needed a flowchart:** branching ≠ sequence. Fix: if order/decisions matter, use [flowcharts](../flowcharts/).
- **Color/style chaos:** Fix: two-color discipline.

## Compose with

- **[sketchnoting](../../drawing/sketchnoting/)** — the freehand sibling; the same five-shape confidence and container/connector thinking applies.
- **[visual-hierarchy](../../foundations/visual-hierarchy/)** — size and centrality show importance.
- **[diagrams-as-code](../diagrams-as-code/)** — Mermaid `mindmap` makes a versionable map.

## The test

For a **mind map**, ask whether it helped you *generate* more than a list would — did unexpected branches appear? For a **concept map**, hand it to someone and have them read three connections aloud as sentences. If the labeled links state real relationships they can follow, the map shows understanding, not just association.
