# The Library, Mapped

*This library is about making things clear visually — so here it is, mapped with its own [diagramming](../skills/diagramming/) skills. It ships in **two renderings of the same truth**: a crafted image for organic (human) minds, and Mermaid source for inorganic (machine) minds. That duality is a principle in its own right — see [two renderings for two minds](two-renderings-for-two-minds.md).*

---

## The organic rendering — crafted for the human eye

![The library's flow, art-directed: a need enters the recommendation engine, is composed through meaning → form → polish, tested for whether it landed, all resting on the foundations.](../assets/library-map.png)

*Hand-crafted in [`assets/library-map.svg`](../assets/library-map.svg) (versionable text) and rendered to PNG by `npm run render`. Symmetry, balance, and soft elevation aren't decoration here — for an organic mind they're how the map is grasped at a glance.*

---

## The inorganic rendering — Mermaid source

*The same flow as [diagrams-as-code](../skills/diagramming/diagrams-as-code/): auto-laid, diff-able, and validated by the same CI check that renders every other diagram in the repo.*

```mermaid
flowchart TD
    Need([Your need]) --> Engine[Recommendation Engine<br/>the front door]
    Engine -->|routes by the relationship<br/>+ audience + medium| Compose

    subgraph Compose["Compose · meaning → form → polish"]
      direction LR
      Meaning[MEANING<br/>narrative · data-storytelling<br/>executive-brief] --> Form[FORM<br/>diagrams · charts<br/>slides · wireframes] --> Polish[POLISH<br/>the foundations]
    end

    Compose --> Test{Did it land<br/>in another mind?}
    Test -->|no — fix upstream| Engine
    Test -->|yes| Done([Message landed])

    Foundations[/FOUNDATIONS<br/>hierarchy · layout · type · color · accessibility/]
    Foundations -. underlie everything .-> Compose
```

**Reading it:** you start with a *need*, not a menu. The [recommendation engine](../recommend/recommendation-engine.md) routes you to a few skills. You [compose](composition.md) them in **meaning → form → polish** order. Then you [measure the landing](measuring-the-landing.md) — and if it didn't land, you fix upstream (usually meaning or hierarchy), not by adding polish. The [foundations](../skills/foundations/) sit under every stage.

## The five families at a glance

```mermaid
flowchart LR
    F[Foundations<br/>why it looks right/wrong]
    D[Diagramming<br/>structure & flow]
    V[Data viz<br/>numbers → insight]
    P[Presentations<br/>taking an audience somewhere]
    R[Drawing<br/>idea out of your head, fast]
    F --- D & V & P & R
```

Foundations connect to all four because they underlie everything. The other four answer different questions; you reach for the family whose question matches your need.

## Why a map at all

Two reasons, both honest:

1. **It's the fastest orientation.** A newcomer sees the whole shape in one screen — far quicker than reading the catalog.
2. **It's a worked example by existence.** A library about visual clarity that *couldn't* draw itself clearly would undercut its own claim. This map is small, versioned, and CI-checked — exactly what [diagrams-as-code](../skills/diagramming/diagrams-as-code/) and [architecture-diagrams](../skills/diagramming/architecture-diagrams/) recommend.

For the full inventory rather than the shape, see the [catalog](../skills/README.md) or the machine-readable [`skills.json`](../skills.json).
