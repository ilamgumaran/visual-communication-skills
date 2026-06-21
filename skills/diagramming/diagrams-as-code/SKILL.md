---
name: diagrams-as-code
description: >
  Author diagrams as text (Mermaid, Graphviz/DOT, PlantUML, D2) so they are
  versionable, diffable, reviewable in pull requests, and regenerable. Use for
  any diagram that lives near code or documentation, or that will change over
  time.
family: diagramming
status: authored
---

# Diagrams as Code

> **In one line:** if a diagram describes something that changes, write it as text so it changes with the thing.

## When this fits

- The diagram lives in a repo, doc site, wiki, or PR.
- It will be updated as the system evolves (most technical diagrams).
- You want diagrams reviewed like code, with diffs and history.

## When it doesn't (reach for these instead)

- Freeform, layout-critical, or artistic visuals where exact placement is the point → a visual editor or [sketchnoting](../../drawing/sketchnoting/).
- A one-off you'll never touch again and a sketch is faster.

## The partnership note

| The human brings | An AI partner brings |
|---|---|
| The system being described, the level of detail | Fluency in the markup, generating correct syntax first try, refactoring the diagram as the system changes, keeping it consistent with prose |

This is a skill where the AI side is especially strong: generating and updating diagram source is fast, exact, and tireless. Lean on it.

## The craft

### Principles
1. **Text is the source of truth.** The rendered image is a build artifact. Store and review the source; regenerate the image.
2. **It belongs next to what it describes.** Put the diagram source in the same repo/doc as the code or design it explains, so they drift together — and get fixed together in the same PR.
3. **Pick the tool by the job, not by habit:**
   - **Mermaid** — flowcharts, sequence, state, ER, Gantt, class. Renders natively in GitHub/GitLab/many docs tools. The pragmatic default.
   - **Graphviz/DOT** — large auto-laid-out graphs, dependency trees, anything where you want the layout engine to do the work.
   - **PlantUML** — rich UML (component, deployment, detailed class), bigger feature set.
   - **D2** — modern syntax, strong layout, good for architecture.
4. **Let the layout engine work; fight it last.** The point of as-code is that you describe *relationships* and the tool places things. Manual positioning defeats the purpose — reach for it only when readability demands.
5. **Accessibility for free-ish.** The text source doubles as a description for screen readers and search. Keep node labels human-readable.

### Process
1. Choose the renderer your destination supports (GitHub → Mermaid is safest).
2. Express the diagram as relationships, not coordinates.
3. Commit the source alongside the docs/code.
4. Render in CI or the docs pipeline; never hand-edit the output.
5. Update the source in the same PR that changes the underlying system.

### Recipes
- **Mermaid in Markdown:** fence a block with ```` ```mermaid ````; GitHub, GitLab, Obsidian, and many static-site generators render it inline. Zero toolchain.
- **Keep IDs short, labels readable:** `A[Order Service]` — terse node id, clear label. Makes the source easy to edit and diffs clean.
- **One diagram per file** for big diagrams, embedded for small ones — so a diff touches only what changed.
- **CI render check:** lint/compile diagram sources in CI so a broken diagram fails the build like broken code.

Minimal examples:
```mermaid
stateDiagram-v2
    [*] --> Draft
    Draft --> Review: submit
    Review --> Draft: changes requested
    Review --> Published: approve
    Published --> [*]
```
```dot
digraph deps { rankdir=LR; "api" -> "auth"; "api" -> "db"; "worker" -> "db"; }
```

### Common mistakes
- **Committing only the PNG:** image drifts from reality, nobody can edit it. Fix: commit source; generate image.
- **Over-positioning:** wrestling the layout engine into manual coordinates. Fix: trust auto-layout; simplify the graph instead.
- **Wrong renderer for the destination:** PlantUML where only Mermaid renders. Fix: match tool to platform support.
- **Giant single diagram:** Fix: split; link smaller diagrams (pairs with the C4 ladder in [architecture-diagrams](../architecture-diagrams/)).

## Compose with

- **[flowcharts](../flowcharts/)**, **[sequence-diagrams](../sequence-diagrams/)**, **[architecture-diagrams](../architecture-diagrams/)** — this skill is *how* you render all of them durably.
- **[accessibility](../../foundations/accessibility/)** — the text source supports alt text and search.

## The test

Change the system, then change the diagram in the same commit, and let the diff show exactly what moved. If updating the diagram feels as natural as updating code, you've adopted the skill.
