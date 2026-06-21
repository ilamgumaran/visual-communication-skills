# The Recommendation Engine

**This is the front door. Don't browse the catalog — start here.**

Find the row that matches your need. It hands you the few skills worth your time *right now*, in order, and tells you why. Take those, ignore the rest. When your need changes, come back.

> **How to read a recommendation:** skills are listed in the order you should apply them. **Bold** = the load-bearing skill for that need; the others support it. Every recommendation also names the [foundation](../skills/foundations/) skills that quietly underlie it — apply those unless you're in a hurry.

---

## Step 1 — Answer three questions first

Before any skill, lock these down. Most weak visuals fail here, not in execution.

1. **Audience** — who sees this, and what do they already know?
2. **The one takeaway** — if they remember *one* thing, what is it? (If you can't name it in a sentence, stop and find it. No skill rescues a missing point.)
3. **Medium** — screen, print, projected on a wall, a phone, a whiteboard? It changes everything downstream.

Hold those three. Now find your need.

> **Prefer to start from your role?** The [domain packs](../docs/domain-packs.md) give opinionated starting sets for engineers, data/ML, PMs, researchers, leaders, and designers. And whatever you build, [measuring the landing](../docs/measuring-the-landing.md) is how you know it worked.

---

## Step 2 — Find your need

### "I need to explain how something is structured or how it flows"

| Your situation | Reach for (in order) | Why |
|---|---|---|
| A process with steps, decisions, branches | **[flowcharts](../skills/diagramming/flowcharts/)** → [diagrams-as-code](../skills/diagramming/diagrams-as-code/) | Flowcharts are the native shape of "what happens, then what" |
| How software components connect | **[architecture-diagrams](../skills/diagramming/architecture-diagrams/)** → [diagrams-as-code](../skills/diagramming/diagrams-as-code/) | Architecture has conventions (layers, boundaries) worth following |
| How parties talk over time (APIs, protocols, handoffs) | **[sequence-diagrams](../skills/diagramming/sequence-diagrams/)** → [diagrams-as-code](../skills/diagramming/diagrams-as-code/) | Time-ordered messaging is what sequence diagrams are *for* |
| Not sure which diagram type | **[choosing-a-diagram](../skills/diagramming/choosing-a-diagram/)** first | A 2-minute chooser that routes you correctly |
| Data entities and their relationships | **[choosing-a-diagram](../skills/diagramming/choosing-a-diagram/)** → [entity-relationship](../skills/diagramming/entity-relationship/) | |

*Underlying foundations:* [visual-hierarchy](../skills/foundations/visual-hierarchy/), [layout-and-grids](../skills/foundations/layout-and-grids/).

### "I have data and need to show what it means"

| Your situation | Reach for (in order) | Why |
|---|---|---|
| I have numbers but don't know the right chart | **[choosing-a-chart](../skills/data-visualization/choosing-a-chart/)** first | Routes by the *relationship* in your data, not by chart gallery |
| The number is the point; I need it to land | **[data-storytelling](../skills/data-visualization/data-storytelling/)** → choosing-a-chart | Story first, chart second |
| Many metrics, ongoing monitoring | **[dashboard-design](../skills/data-visualization/dashboard-design/)** → choosing-a-chart | Dashboards have different rules than single charts |
| One killer stat in a presentation | **data-storytelling** → [slide-design](../skills/presentations/slide-design/) | |

*Underlying foundations:* [color-and-contrast](../skills/foundations/color-and-contrast/), [visual-hierarchy](../skills/foundations/visual-hierarchy/), [accessibility](../skills/foundations/accessibility/).

### "I have to present to a room (or a screen full of people)"

| Your situation | Reach for (in order) | Why |
|---|---|---|
| Building a deck from scratch | **[narrative-structure](../skills/presentations/narrative-structure/)** → [slide-design](../skills/presentations/slide-design/) → [delivery](../skills/presentations/delivery-and-speaker-notes/) | Story before slides, always |
| Senior stakeholders, little time | **[executive-brief](../skills/presentations/executive-brief/)** → narrative-structure | Execs need the answer first, detail on demand |
| Data-heavy presentation | narrative-structure → [data-storytelling](../skills/data-visualization/data-storytelling/) → slide-design | |
| My slides are walls of text | **[slide-design](../skills/presentations/slide-design/)** | One idea per slide; headline = takeaway |
| I have good slides but freeze on stage | **[delivery-and-speaker-notes](../skills/presentations/delivery-and-speaker-notes/)** | |
| It must work on **one page/poster with no presenter** | **[poster-and-onepager](../skills/presentations/poster-and-onepager/)** | Standalone surface; must land on skim *and* reward a read |

*Underlying foundations:* [typography](../skills/foundations/typography/), [layout-and-grids](../skills/foundations/layout-and-grids/), [visual-hierarchy](../skills/foundations/visual-hierarchy/).

### "I need to get an idea out of my head, fast"

| Your situation | Reach for (in order) | Why |
|---|---|---|
| Designing a screen / app flow | **[wireframing](../skills/drawing/wireframing/)** | Low-fidelity on purpose — decide structure before pixels |
| Taking visual notes / capturing a talk | **[sketchnoting](../skills/drawing/sketchnoting/)** | Drawing to *think* and remember, not to be pretty |
| Explaining a concept on a whiteboard | sketchnoting → choosing-a-diagram | |
| An abstract idea needs a **picture/metaphor to click** | **[freehand-illustration](../skills/drawing/freehand-illustration/)** | The right metaphor does the explaining (map unfamiliar → familiar) |
| I "can't draw" | **sketchnoting** (start here) | It teaches the 5 shapes that draw anything |

*Underlying foundations:* [visual-hierarchy](../skills/foundations/visual-hierarchy/), [layout-and-grids](../skills/foundations/layout-and-grids/).

### "Something looks off and I don't know why"

This is a **foundations** problem. In order of how often it's the culprit:

1. **[visual-hierarchy](../skills/foundations/visual-hierarchy/)** — everything competes for attention; nothing leads. (Most common.)
2. **[layout-and-grids](../skills/foundations/layout-and-grids/)** — misalignment and uneven spacing read as "amateur" even when nothing else is wrong.
3. **[typography](../skills/foundations/typography/)** — too many fonts/sizes, bad line length, weak contrast in weight.
4. **[color-and-contrast](../skills/foundations/color-and-contrast/)** — too many colors, no dominant one, or low contrast.
5. **[accessibility](../skills/foundations/accessibility/)** — if it fails contrast or relies on color alone, it looks *and* fails.

---

## Step 3 — Recommended starter bundles

If you want a ready-made set instead of a single skill:

| Bundle | Skills | For |
|---|---|---|
| **The Explainer** | choosing-a-diagram + flowcharts + visual-hierarchy | Documenting how something works |
| **The System Map** | architecture-diagrams + diagrams-as-code + layout-and-grids | Engineering design docs |
| **The Data Story** | data-storytelling + choosing-a-chart + color-and-contrast + accessibility | Turning numbers into a decision |
| **The Boardroom Deck** | executive-brief + narrative-structure + slide-design + typography | High-stakes, senior audience |
| **The Full Talk** | narrative-structure + slide-design + delivery + data-storytelling | A conference talk or all-hands |
| **The Fast Thinker** | sketchnoting + wireframing | Early ideation, whiteboarding, UI sketches |
| **The Polish Pass** | visual-hierarchy + layout-and-grids + typography + color-and-contrast + accessibility | "Make this look professional" |

---

## How this engine decides (and how to overrule it well)

These recommendations are **reversible choices** — they carry their reasoning precisely so you can overrule them. The logic is documented in [`docs/how-to-choose.md`](../docs/how-to-choose.md). The short version: it routes by *the relationship you're trying to show* and *the audience's time and context*, not by what looks impressive. You know your room; the engine doesn't. If a recommendation doesn't fit your audience, trust your read — but read its reason first, so you know what you're trading away.
