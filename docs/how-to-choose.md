# How the Recommendation Logic Works

*The [recommendation engine](../recommend/recommendation-engine.md) routes you to skills. This document explains the routing logic — so you can apply it yourself, and overrule it when your judgment is better than the rule.*

---

## The core principle: route by the *relationship*, not the artifact

Beginners ask "what chart/diagram/layout should I use?" — a production question. The library asks a better one: **"what relationship am I trying to make visible?"** The relationship determines the form. Get the relationship right and the form is nearly automatic.

| The relationship you're showing | The form that fits |
|---|---|
| One thing changing over **time** | Line chart; or sequence diagram if it's messages |
| **Comparison** between categories | Bar chart |
| **Part-to-whole** | Stacked bar / treemap (rarely pie) |
| **Correlation** between two variables | Scatter plot |
| **Distribution** of values | Histogram / box plot |
| **Flow** with decisions | Flowchart |
| **Structure** / components & boundaries | Architecture diagram |
| **Interaction** over time between parties | Sequence diagram |
| **Hierarchy** / containment | Tree / nested boxes |
| **A single number that matters** | Big number + one line of context (not a chart) |

If you can name the relationship, you're 80% done. This is why [choosing-a-chart](../skills/data-visualization/choosing-a-chart/) and [choosing-a-diagram](../skills/diagramming/choosing-a-diagram/) exist as their own skills — they *are* this routing step.

---

## The four routing inputs

Every recommendation weighs four things, in this priority order:

### 1. The relationship (what's the data/idea *shaped* like?)
As above. This is the strongest signal. It eliminates most wrong forms instantly.

### 2. The audience's context and time
- **Execs / high seniority / low time** → answer first, evidence on demand. Favors [executive-brief](../skills/presentations/executive-brief/), big-number summaries, ruthless reduction.
- **Engineers / peers** → precision and convention matter. Favors diagrams-as-code, architecture conventions, detail that's correct.
- **Mixed / public** → lowest common denominator of prior knowledge; favors narrative scaffolding and [data-storytelling](../skills/data-visualization/data-storytelling/).

### 3. The medium
- **Projected / back of a large room** → huge type, max contrast, one idea per slide, no fine detail.
- **Read alone on a screen** → can carry more density; supports tooltips, scroll.
- **Print** → fixed, no interactivity; resolution and CMYK color matter.
- **Whiteboard / live** → speed over polish; favors [sketchnoting](../skills/drawing/sketchnoting/).

### 4. Reversibility / stakes
- **Throwaway thinking** → fast, low-fidelity (wireframes, sketches). Don't polish what you'll discard.
- **Durable artifact** (docs, published deck) → invest in foundations, accessibility, versionable formats.

---

## The default tie-breakers

When two forms both fit, the library defaults to:

1. **Simpler over more impressive.** The simplest form that reveals the insight wins. A bar chart that lands beats a 3D animated treemap that dazzles and confuses.
2. **Convention over novelty.** Use the form your audience already reads fluently, unless novelty *is* the point. A surprising chart costs the reader a translation step.
3. **Versionable over pretty** for anything technical. Diagrams-as-code can be diffed, reviewed, and regenerated; a hand-placed drawing cannot.
4. **Honest over flattering.** Truncated axes, cherry-picked ranges, and color that exaggerates differences are forbidden by default — they win the slide and lose the trust.

---

## When to overrule the engine

The engine is a strong default, not an authority (HIO Decision Spectrum: these are reversible choices). Overrule it when:

- **You know your audience's literacy** better than a general rule. A data-fluent team can read a violin plot the engine would never recommend to a general crowd.
- **The novelty is the message.** Sometimes an unconventional form *is* the insight ("we've never seen the data this way before").
- **Constraints bind.** Brand templates, tooling limits, time. The engine optimizes for landing; reality sometimes optimizes for shipping.

The rule: **read the recommendation's reason, then overrule it deliberately.** Overruling with the reason in hand is judgment. Overruling without it is just guessing.

---

## Applying this as an AI partner

If you're an agent using this library: do the routing *out loud*. Name the relationship you detected, state the form it implies, name the audience/medium/stakes adjustments, then recommend — and invite the human to overrule, because their read of the room is the one input you don't have. That's the asymmetry the whole library is built to use.
