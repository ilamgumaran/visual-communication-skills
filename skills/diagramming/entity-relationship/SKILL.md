---
name: entity-relationship
description: >
  Model data entities, their attributes, and the relationships and cardinality
  between them (one-to-one, one-to-many, many-to-many) so a team can agree on a
  data model before writing migrations. Use when designing or documenting a
  database schema or domain model.
family: diagramming
status: authored
---

# Entity-Relationship Diagrams

> **In one line:** show the nouns of your data and exactly how they relate — one customer, many orders — so the model is agreed before any table is built.

## When this fits

- Designing or documenting a relational schema or a domain model.
- Communicating cardinality (1:1, 1:N, N:M) and key relationships to a team.
- Aligning on the data model before writing migrations or code.

## When it doesn't (reach for these instead)

- Runtime *behavior* / message order → [sequence-diagrams](../sequence-diagrams/).
- Component/service structure → [architecture-diagrams](../architecture-diagrams/).
- General process flow → [flowcharts](../flowcharts/).
- Branching ideas, not data → [mind-maps-and-concept-maps](../mind-maps-and-concept-maps/).

## The partnership note

| The human brings | An AI partner brings |
|---|---|
| The real domain — what an "order" *is* here, which relationships matter, the business rules behind cardinality | Drafting it in Mermaid, applying crow's-foot notation consistently, spotting missing join entities for N:M, flagging unnamed relationships and unkeyed entities |

## The craft

### Principles
1. **Entities are nouns; relationships are verbs.** `CUSTOMER places ORDER`. Every entity is a thing you store rows of; every relationship reads as a sentence. If a relationship has no verb, you don't yet understand it.
2. **Cardinality on both ends, always.** The whole value of an ER diagram is encoding *how many*: one customer to many orders, one order to one-or-more line items. State minimum and maximum on each end (zero-or-many vs. one-or-many is a real distinction — it's the difference between optional and required).
3. **Many-to-many hides a join entity.** A raw N:M (`STUDENT` ↔ `COURSE`) almost always resolves into an associative entity (`ENROLLMENT`) carrying its own attributes (grade, date). Surfacing it is usually the most useful move you make.
4. **Pick the altitude: conceptual, logical, or physical.** *Conceptual* = entities + relationships only (for stakeholders). *Logical* = + attributes and keys (for design). *Physical* = + types, indexes, constraints (for implementation). Don't mix — a stakeholder doesn't need `VARCHAR(255)`.
5. **Keys make relationships real.** A relationship is implemented by a foreign key. Naming the primary key of each entity (and which FK carries the relationship) turns a picture into a buildable schema.

### Process
1. List the **entities** (the nouns you store). Keep them singular and specific.
2. For each pair that relates, write the **relationship as a verb** in both directions ("a customer *places* orders"; "an order *is placed by* one customer").
3. Assign **cardinality** to each end (one/many, optional/required).
4. **Resolve every N:M** into a join entity; give it its own attributes and key.
5. Add **attributes and keys** at the altitude you're working (logical/physical).
6. Verify each entity is reachable and each relationship is named and keyed.

### Recipes
Mermaid (renders on GitHub; see [diagrams-as-code](../diagrams-as-code/)):
```mermaid
erDiagram
    CUSTOMER ||--o{ ORDER : places
    ORDER ||--|{ LINE_ITEM : contains
    PRODUCT ||--o{ LINE_ITEM : "appears in"
    CUSTOMER {
        uuid id PK
        string email
        string name
    }
    ORDER {
        uuid id PK
        uuid customer_id FK
        timestamp placed_at
        string status
    }
    LINE_ITEM {
        uuid id PK
        uuid order_id FK
        uuid product_id FK
        int quantity
    }
```
- **Crow's-foot cheat sheet:** `||` = exactly one, `o{` = zero-or-many, `|{` = one-or-many, `o|` = zero-or-one. The symbol nearest the entity describes that entity's participation. `CUSTOMER ||--o{ ORDER` reads "one customer has zero-or-many orders; each order has exactly one customer."
- **N:M resolution recipe:** see two entities you want to connect many-to-many? Insert a join entity named after the *act* (`ENROLLMENT`, `LINE_ITEM`, `MEMBERSHIP`) and connect each side `||--o{` to it.
- **Conceptual first for stakeholders:** strip attributes entirely; show only `CUSTOMER ||--o{ ORDER : places`. Add detail only when the audience needs to build.

### Common mistakes
- **Unnamed relationships:** a bare line between boxes. Fix: every relationship gets a verb.
- **Raw many-to-many:** Fix: resolve into a join entity with its own attributes.
- **Missing cardinality:** Fix: mark both ends; distinguish optional (zero) from required (one).
- **Mixed altitude:** physical types in a stakeholder diagram. Fix: pick conceptual/logical/physical and hold it.
- **Plural or vague entities:** `DATA`, `INFO`, `ORDERS`. Fix: singular, specific nouns.

## Compose with

- **[diagrams-as-code](../diagrams-as-code/)** — version the schema diagram next to the migrations so they drift, and get fixed, together.
- **[architecture-diagrams](../architecture-diagrams/)** — the ER diagram details what lives inside a single datastore box.
- **[choosing-a-diagram](../choosing-a-diagram/)** — confirm you want data structure, not flow or interaction.

## The test

Hand the diagram to someone who'll build against the schema and ask them to read three relationships aloud as sentences, with the counts. If they say "one customer has many orders, each line item belongs to exactly one order and one product" without asking you what a line means, the model is communicated — and probably buildable.
