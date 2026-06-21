---
name: entity-relationship
description: >
  Model data entities, their attributes, and the relationships and cardinality
  between them (one-to-many, many-to-many). Use when designing or documenting a
  database schema or domain model.
family: diagramming
status: planned
---

# Entity-Relationship Diagrams

> **In one line:** show the nouns of your data and exactly how they relate — one customer, many orders.

> **🚧 Status: planned.** This skill is scaffolded but not yet fully authored. The structure below is real; the depth is coming. **Contributions welcome** — copy the [template](../../_template/SKILL.md) and fill the craft sections, then register it in the [catalog](../../README.md) and [recommendation engine](../../../recommend/recommendation-engine.md).

## When this fits

- Designing or documenting a relational schema or a domain model.
- Communicating cardinality (1:1, 1:N, N:M) and key relationships to a team.
- Aligning on the data model before writing migrations.

## When it doesn't (reach for these instead)

- Runtime *behavior* / message order → [sequence-diagrams](../sequence-diagrams/).
- Component/service structure → [architecture-diagrams](../architecture-diagrams/).
- General process flow → [flowcharts](../flowcharts/).

## Meanwhile — use this

Mermaid supports ER diagrams today, so you can get most of the value now via [diagrams-as-code](../diagrams-as-code/):

```mermaid
erDiagram
    CUSTOMER ||--o{ ORDER : places
    ORDER ||--|{ LINE_ITEM : contains
    PRODUCT ||--o{ LINE_ITEM : "appears in"
```

The crow's-foot notation (`||`, `o{`, `|{`) encodes cardinality — that's the heart of the skill. Keep entities as nouns, name every relationship with a verb, and show cardinality on both ends.

## Compose with

- **[diagrams-as-code](../diagrams-as-code/)** — version the schema diagram next to the migrations.
- **[architecture-diagrams](../architecture-diagrams/)** — the ER diagram details what lives inside a datastore box.
