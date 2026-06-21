---
name: architecture-diagrams
description: >
  Show how the components of a software system connect, where the boundaries
  are, and how data flows — at a chosen level of abstraction. Use for design
  docs, onboarding, system reviews, and explaining "how it's built."
family: diagramming
status: authored
---

# Architecture Diagrams

> **In one line:** show the boxes that matter, the lines that connect them, and the boundaries that contain them — at one consistent altitude.

## When this fits

- Explaining how a system is composed: services, datastores, queues, externals.
- Design docs, RFCs, onboarding, incident reviews.
- Communicating boundaries (trust zones, ownership, network edges).

## When it doesn't (reach for these instead)

- A *process* over time → [flowcharts](../flowcharts/).
- *Message ordering* between components → [sequence-diagrams](../sequence-diagrams/).
- Database schema specifically → [entity-relationship](../entity-relationship/).

## The partnership note

| The human brings | An AI partner brings |
|---|---|
| What the system actually is, what to include/omit, which boundary matters | Consistent notation, a clean layout, drafting in code, keeping the diagram in sync with the described system, flagging an unlabeled or mixed-altitude diagram |

## The craft

### Principles
1. **Pick one altitude and hold it.** Context (system + its neighbors), container (deployable units), or component (inside one unit). Mixing altitudes — a whole datacenter next to one class — is the cardinal sin. The [C4 model](https://c4model.com) names these levels; use it as a discipline.
2. **Boxes are nouns, lines are verbs.** Every box is a *thing* (service, store, queue); every line is a *relationship* ("reads from", "publishes to"). Label the lines — unlabeled arrows are the most common failure.
3. **Direction of dependency or data is meaningful.** Decide whether arrows mean "depends on" or "data flows to" and state it. Don't mix the two meanings in one diagram.
4. **Show boundaries explicitly.** Trust zones, networks, ownership, process/deployment boundaries — draw them as containers. Boundaries are often the whole point.
5. **Legend or it didn't happen.** If shape/color encodes type (datastore vs. service vs. external), include a legend.

### Process
1. State the diagram's question: "How does X work at the [context/container/component] level?"
2. List the boxes at that altitude — and ruthlessly omit anything below it.
3. Draw relationships; label each with the verb and (if useful) protocol/payload.
4. Group boxes inside boundary containers.
5. Add a legend; mark externals (third parties) distinctly.
6. Verify a newcomer can name the boundaries and the main data path.

### Recipes
Mermaid (containers + boundaries):
```mermaid
flowchart LR
    subgraph Client
      U[Web App]
    end
    subgraph Platform[Our Platform — trust boundary]
      A[API Gateway] --> S[Order Service]
      S -->|reads/writes| DB[(Orders DB)]
      S -->|publishes events| Q[[Event Bus]]
    end
    subgraph External
      P[Payment Provider]
    end
    U -->|HTTPS| A
    S -->|charge| P
```
- **C4 ladder:** start at Context (one box = your system, plus users and externals), then zoom to Containers, then Components — one diagram per level, linked. Don't try to do all three at once.
- **Legend recipe:** cylinder = datastore, double-bracket = queue/bus, plain box = service, dashed box = external/third-party.

### Common mistakes
- **Mixed altitude:** a load balancer next to a single function. Fix: pick one level.
- **Unlabeled lines:** Fix: every connection gets a verb.
- **Arrow-meaning drift:** some arrows mean "calls", others "data". Fix: one meaning per diagram; state it.
- **No boundaries:** a flat soup of boxes. Fix: group into trust/network/ownership containers.
- **Everything on one canvas:** Fix: use the C4 ladder; link levels instead of cramming.

## Compose with

- **[diagrams-as-code](../diagrams-as-code/)** — keep it in the repo, diff it in PRs.
- **[sequence-diagrams](../sequence-diagrams/)** — architecture shows the static map; sequence shows a request's journey through it.
- **[layout-and-grids](../../foundations/layout-and-grids/)** + **[visual-hierarchy](../../foundations/visual-hierarchy/)** — align boxes, lead with the core service.

## The test

Ask a new engineer: "What are the main pieces, where's the trust boundary, and how does a request flow through?" If they can answer from the diagram alone, it works. If they ask "what does this arrow mean?", label it.
