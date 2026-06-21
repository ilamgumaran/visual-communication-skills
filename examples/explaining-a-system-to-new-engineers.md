# Worked Example — Explaining a System to New Engineers

**The need (in the maker's words):** *"Every new engineer takes two or three weeks to understand how our authentication actually works. I keep redrawing it on whiteboards. I want something that lives in the repo and actually lands."*

This walks the whole path: three questions → [recommendation engine](../recommend/recommendation-engine.md) → composed skills → finished, versionable artifacts → the test.

---

## Step 1 — The three questions (before any drawing)

The library refuses to start until these are answered. Most weak diagrams fail here.

1. **Audience:** new backend engineers, competent but new to *this* system. They read sequence and architecture diagrams fluently.
2. **The one takeaway:** *"A login request is validated by a separate Auth service, and the token it returns is what every later request carries."* (One sentence. If we couldn't name it, no diagram would rescue it.)
3. **Medium:** the repo's `README` / docs site, read alone on a screen — and it must stay correct as the system changes.

> **Partnership note:** the human owns all three answers — especially #2, *which* fact matters most. The AI partner can't know that the token-handoff is the thing newcomers stumble on. That judgment set the whole direction.

## Step 2 — Ask the recommendation engine

Need: *"explain how something is structured / how it flows."* Two relationships are actually in play — the **static structure** (what talks to what) and the **interaction over time** (the login handshake). The engine routes:

- structure → **[architecture-diagrams](../skills/diagramming/architecture-diagrams/)**
- timed handshake → **[sequence-diagrams](../skills/diagramming/sequence-diagrams/)**
- both → **[diagrams-as-code](../skills/diagramming/diagrams-as-code/)** so they live in the repo and stay correct
- underlying → **[visual-hierarchy](../skills/foundations/visual-hierarchy/)**

This is the [composition principle](../docs/composition.md) in action: *two relationships → two diagrams*, not one cramped "everything diagram."

## Step 3 — Compose the skills

### 3a. Structure first ([architecture-diagrams](../skills/diagramming/architecture-diagrams/))

Pick **one altitude** (container level), make boxes nouns and lines verbs, show the **trust boundary** (the whole point for an auth system):

```mermaid
flowchart LR
    U[Web App] -->|HTTPS login| A[API Gateway]
    subgraph Platform[Our Platform — trust boundary]
      A -->|validate| Auth[Auth Service]
      A -->|authorized calls| S[Resource Service]
      Auth -->|reads| UDB[(User Store)]
      S -->|verifies token| Auth
    end
```

### 3b. The handshake over time ([sequence-diagrams](../skills/diagramming/sequence-diagrams/))

Time runs downward; **pair every request with a response**; draw the **failure path** (where newcomers' bugs actually live):

```mermaid
sequenceDiagram
    participant U as Web App
    participant A as API Gateway
    participant Auth as Auth Service
    U->>A: POST /login (credentials)
    A->>Auth: validate(credentials)
    alt valid
        Auth-->>A: signed token
        A-->>U: 200 OK (token)
        Note over U: token carried on every later request
    else invalid
        Auth-->>A: rejected
        A-->>U: 401 Unauthorized
    end
```

### 3c. Make it land ([visual-hierarchy](../skills/foundations/visual-hierarchy/)) + keep it true ([diagrams-as-code](../skills/diagramming/diagrams-as-code/))

- The `Note over U: token carried on every later request` is deliberate — it puts the **one takeaway** *on* the diagram so the eye lands on it, not on the boxes.
- Both diagrams are Mermaid, committed next to the code. When auth changes, the diagram changes in the **same pull request** — no more stale whiteboard photo.

> **Partnership note:** here the AI partner carried most of the load — generating correct Mermaid first try, keeping notation consistent across both diagrams, catching that the original draft had no `401` path. The human decided the token-handoff deserved the on-diagram callout. Generation + consistency from one side; significance + the cut from the other.

## Step 4 — The test

Hand both diagrams to an engineer who's never seen the system. Ask: *"Where's the trust boundary, and what does a request carry after login?"* If they answer from the diagrams alone — without your narration — it landed. If they ask "what does this arrow mean?", you label it (a [architecture-diagrams](../skills/diagramming/architecture-diagrams/) fix), and try again.

**Outcome:** the artifact isn't done because it's drawn — it's done when the next new hire gets it in minutes instead of weeks, *and* it stays correct because it's code. That's the [win-win-win](../docs/philosophy.md): the objective lands, the maker stops re-drawing whiteboards, and the partnership produced something neither half makes as well alone.
