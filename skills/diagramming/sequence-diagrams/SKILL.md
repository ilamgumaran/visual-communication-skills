---
name: sequence-diagrams
description: >
  Show how parties exchange messages over time — the ordered choreography of a
  request, protocol, or interaction. Use for API call flows, auth handshakes,
  distributed transactions, and any "who calls whom, in what order" question.
family: diagramming
status: authored
---

# Sequence Diagrams

> **In one line:** time runs downward, parties stand in columns, and every arrow is a message — it's the choreography of an interaction.

## When this fits

- The *order* of messages between parties matters (API flows, handshakes).
- Authentication/authorization sequences, webhooks, retries, sagas.
- Debugging or documenting "what calls what, and then what."

## When it doesn't (reach for these instead)

- Static structure of components → [architecture-diagrams](../architecture-diagrams/).
- Internal branching logic of one process → [flowcharts](../flowcharts/).
- More than ~6 participants → split the interaction; lifelines get unreadable.

## The partnership note

| The human brings | An AI partner brings |
|---|---|
| The true sequence, the failure/retry cases that matter | Drafting it in Mermaid, keeping arrow types consistent, surfacing missing error paths and un-returned calls |

## The craft

### Principles
1. **Time is the vertical axis.** Top = first, bottom = last. Never make the reader hunt for order.
2. **Participants are columns; keep them few.** 3–5 lifelines is comfortable. Each is a role/service, named consistently.
3. **Arrow types carry meaning.** Solid arrow = synchronous call/request; dashed arrow = response/return; open arrowhead = async message. Use them precisely.
4. **Show activation, returns, and the unhappy path.** Every request should have a visible response (or an explicit "fire and forget"). Include the error/timeout/retry case — it's usually the point of drawing this at all.
5. **Group with fragments.** Use `alt` (alternatives), `opt` (optional), `loop`, and `par` (parallel) to show conditional and repeated flows without a second diagram.

### Process
1. List participants left-to-right in the order they first act.
2. Trace the happy path top to bottom, one message per line.
3. Pair every request with its response (or mark async).
4. Add the important alternate/error paths as fragments.
5. Label messages with the action and key data (not full payloads).

### Recipes
Mermaid:
```mermaid
sequenceDiagram
    participant U as User
    participant A as API
    participant Auth as Auth Service
    participant DB as Database
    U->>A: POST /login (credentials)
    A->>Auth: validate(credentials)
    alt valid
        Auth-->>A: token
        A->>DB: log session
        A-->>U: 200 OK (token)
    else invalid
        Auth-->>A: rejected
        A-->>U: 401 Unauthorized
    end
```
- **Always-return recipe:** for every `->>` request, add the matching `-->>` response on its own line. Missing returns are the #1 sequence-diagram bug.
- **Error-first value:** if you only have time for one alternate path, draw the failure case — it's where the real complexity (and the real bugs) live.

### Common mistakes
- **No responses:** only requests drawn. Fix: pair every call with a return or mark it async.
- **Too many participants:** Fix: collapse minor actors or split the diagram.
- **Order ambiguity:** messages not strictly top-down. Fix: one message per row, time strictly downward.
- **Mixing sync/async arrows carelessly:** Fix: solid = sync request, dashed = return, open head = async.
- **Skipping the unhappy path:** Fix: add `alt` for the error/timeout — usually the reason the diagram exists.

## Compose with

- **[architecture-diagrams](../architecture-diagrams/)** — the static map; the sequence is one request's journey across it.
- **[diagrams-as-code](../diagrams-as-code/)** — keep it versioned next to the code it describes.

## The test

Ask a reader to narrate the interaction step by step from the top. If they recover the order and can point to what happens when it fails, the diagram has done its job.
