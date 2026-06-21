---
name: flowcharts
description: >
  Draw processes with steps, decisions, and branches so a reader can follow
  "what happens, then what" without prose. Use for procedures, algorithms,
  decision logic, user journeys, and onboarding flows.
family: diagramming
status: authored
---

# Flowcharts

> **In one line:** a flowchart turns a process into a path the eye can walk.

## When this fits

- A procedure or algorithm with a clear start, steps, and end.
- Decision logic with branches ("if approved… else…").
- User journeys, onboarding, troubleshooting trees.

## When it doesn't (reach for these instead)

- Static structure (components, not steps) → [architecture-diagrams](../architecture-diagrams/).
- Timed messages between parties → [sequence-diagrams](../sequence-diagrams/).
- More than ~15–20 nodes → split into sub-flows; one giant flowchart is unreadable.

## The partnership note

| The human brings | An AI partner brings |
|---|---|
| The real process and its edge cases | Drafting it cleanly in Mermaid, keeping shape conventions consistent, catching missing branches and dead ends |

## The craft

### Principles
1. **One start, clear ends.** Every flow has a single entry. Mark all terminal states (including failure/exit).
2. **Shapes are a language — use them consistently.** Rectangle = action/process; diamond = decision; rounded/stadium = start/end; parallelogram = input/output. Don't improvise shapes.
3. **Decisions have labeled exits.** Every diamond's branches are labeled (Yes/No, or the condition). Unlabeled branches force the reader to guess.
4. **Flow direction is consistent.** Top-to-bottom or left-to-right — pick one and keep it. Backward arrows (loops) should be visually obvious as loops.
5. **No dead ends, no orphan nodes.** Every path reaches an end; every node is reachable.

### Process
1. List the steps in order, as verbs ("Validate input", "Send email").
2. Mark the decision points and their conditions.
3. Identify all terminal states — success *and* failure.
4. Lay out top-to-bottom; route decisions so the "happy path" runs straight down.
5. Label every decision branch. Verify each node is reachable and every path ends.

### Recipes
Mermaid (see [diagrams-as-code](../diagrams-as-code/)):
```mermaid
flowchart TD
    A([Start]) --> B[Receive request]
    B --> C{Valid?}
    C -- No --> E[Return 400 error]
    C -- Yes --> D[Process request]
    D --> F{Success?}
    F -- No --> G[Log & retry]
    G --> D
    F -- Yes --> H([Done])
    E --> H
```
- **Happy-path-straight recipe:** keep the main success path as a straight vertical spine; branch errors off to the side. The reader's eye should fall down the happy path effortlessly.
- **Swimlanes** when responsibility matters: group nodes by who/what performs them (Mermaid subgraphs or a tool with lanes).

### Common mistakes
- **Shape salad:** inconsistent or invented shapes. Fix: stick to the four standard shapes.
- **Unlabeled decisions:** Fix: label every branch.
- **The mega-flow:** 40 nodes on one page. Fix: collapse sub-processes into a single node that links to its own flow.
- **Crossing arrows everywhere:** Fix: reorder nodes; minimize crossings; route the happy path straight.
- **Missing failure paths:** Fix: every decision and external call needs its "else" / error exit.

## Compose with

- **[diagrams-as-code](../diagrams-as-code/)** — version it; regenerate as the process changes.
- **[visual-hierarchy](../../foundations/visual-hierarchy/)** — make the happy path the visual spine.
- **[choosing-a-diagram](../choosing-a-diagram/)** — confirm flow is the right form first.

## The test

Hand it to someone who doesn't know the process and ask them to trace one path aloud. If they can walk start→end and correctly take a branch without asking you what an arrow means, it works.
