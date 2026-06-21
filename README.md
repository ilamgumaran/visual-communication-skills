# Visual Communication Skills

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Validate diagrams](https://github.com/ilamgumaran/visual-communication-skills/actions/workflows/validate-diagrams.yml/badge.svg)](https://github.com/ilamgumaran/visual-communication-skills/actions/workflows/validate-diagrams.yml)

A **modular, composable library of skills for drawing and presentations** — every form of visual communication, from a back-of-napkin sketch to a board-level deck, from an architecture diagram to a data story.

![How a need becomes a message that lands: it enters the recommendation engine, is composed through meaning → form → polish, tested for whether it landed, all resting on the foundations.](assets/library-map.png)

> *Above is the library's own map, shown in its **organic-intelligence rendering** — hand-crafted for the human eye. The same map exists as [Mermaid source](docs/library-map.md) for machines. Keeping [two renderings for two minds](docs/two-renderings-for-two-minds.md) is itself a principle here.*

It is built so you **take only what you need**. You are not meant to read it cover to cover. You arrive with a need ("I have to explain this system to new engineers", "I have 40 numbers and 5 minutes", "I need to draw this idea so a stranger gets it"), and the library hands you the few skills that fit — and tells you *why* those and not others.

> **New here? Don't browse — get a recommendation.**
> Go to **[`recommend/recommendation-engine.md`](recommend/recommendation-engine.md)**, find the row that matches your need, and it points you at the 2–4 skills worth your time right now.
>
> **Want to see it in motion first?** The **[worked examples](examples/)** take a real need end to end — three questions → recommendation → composed skills → finished artifact.

---

## What this is built on

This library is a sibling of the **HIO (Harmonized Intelligence Orchestration)** family — a body of work about orchestrating human (organic) and AI (inorganic) intelligence into partnerships that produce what neither could alone.

| Layer | Repo | Relevance here |
|---|---|---|
| Cognition theory | [`thoughtexperiments`](https://github.com/ilamgumaran/thoughtexperiments) | How attention and meaning form — why a good diagram *lands* |
| HIO framework | [`thought-org-with-human-ai-hybrid`](https://github.com/ilamgumaran/thought-org-with-human-ai-hybrid) | Resonance, win-win-win, asymmetry-as-invitation — the philosophy this library applies |
| Engineering org | [`software-engineer-core-structure`](https://github.com/ilamgumaran/software-engineer-core-structure) | Where visual skills plug into roles and growth |
| Agentic toolkit | [`software-engineering-hio-agent-framework`](https://github.com/ilamgumaran/software-engineering-hio-agent-framework) | The 6 agent types & cognitive functions that use these skills |

You do **not** need to know HIO to use this library — every skill stands on its own craft. But the *shape* of the library comes from HIO, and **[`docs/philosophy.md`](docs/philosophy.md)** explains that shape in two minutes if you're curious.

The one idea worth carrying in: **a visual is not finished when it is drawn. It is finished when the message lands in another mind.** That is the test every skill here is bent toward.

---

## How the library is organized

Skills are small, self-contained, and composable — like instruments in an orchestra, not chapters in a textbook. You combine a few to do real work.

```
visual-communication-skills/
├── recommend/
│   └── recommendation-engine.md   # START HERE — need → recommended skills
├── examples/                      # Worked examples — the library in motion, end to end
├── docs/
│   ├── philosophy.md              # The HIO grounding (optional, 2 min)
│   ├── how-to-choose.md           # How the recommendation logic works
│   ├── composition.md             # How to combine skills into real deliverables
│   ├── using-with-an-ai-partner.md # The recommend→compose→produce loop with an agent
│   ├── installing-as-agent-skills.md # Install into Claude Code as native Agent Skills
│   ├── measuring-the-landing.md   # Every skill's "did it land?" test, in one practice
│   ├── domain-packs.md            # Opinionated starting sets by role/field
│   ├── library-map.md             # The library mapped — crafted image + Mermaid
│   ├── two-renderings-for-two-minds.md # Organic vs inorganic rendering — a principle
│   ├── diagram-as-data.md         # One YAML → Mermaid · SVG/PNG · editable PowerPoint
│   └── vision-and-roadmap.md      # What this is, and what's done / coming
├── HANDOFF.md                     # Live state for resuming work across sessions
├── index.html                     # Web-readable landing page (open in a browser)
├── skills.json                    # Machine-readable manifest (for agents & tools)
├── assets/                        # Hand-crafted SVGs + rendered PNGs (organic renderings)
├── diagrams/                      # Diagrams as data (YAML specs) + the build/ outputs
├── lib/diagram/                   # The render engine: model · theme · renderers/
├── scripts/                       # check-* · build-manifest · render-images · diagram · package-skills
├── web/                           # Optional live recommender (vanilla JS, no build)
└── skills/
    ├── README.md                  # Full catalog (every skill, grouped, with status)
    ├── foundations/               # Cross-cutting — used by almost everything
    ├── diagramming/               # Structure & systems: flow, architecture, sequence…
    ├── data-visualization/        # Numbers → insight: charts, dashboards, data stories
    ├── presentations/             # Decks & narrative: structure, slides, delivery
    └── drawing/                   # Freehand & UI: wireframes, sketchnotes, illustration
```

### The five families

| Family | Answers the question | Reach for it when… |
|---|---|---|
| **[Foundations](skills/foundations/)** | "Why does this look right / wrong?" | Anything visual — these underlie all other families |
| **[Diagramming](skills/diagramming/)** | "How is this structured / how does it flow?" | Explaining a system, process, or relationship |
| **[Data visualization](skills/data-visualization/)** | "What do these numbers *mean*?" | You have data and need to reveal an insight |
| **[Presentations](skills/presentations/)** | "How do I take an audience somewhere?" | You must persuade, inform, or align a room |
| **[Drawing](skills/drawing/)** | "How do I get the idea out of my head, fast?" | Early thinking, UI ideas, visual notes |

---

## How to use a single skill

Each skill is one `SKILL.md` file with a consistent shape:

1. **Frontmatter** — a one-paragraph description and *when to use it* (so an agent or a person can match it to a need).
2. **When this fits / when it doesn't** — so you don't over-reach.
3. **The partnership note** — what the human brings, what an AI partner brings (the asymmetry that makes the work better than either alone).
4. **The craft** — principles, a repeatable process, recipes, and the common mistakes.
5. **Compose with** — the other skills that pair naturally.

Read only the skills the recommendation engine hands you. Ignore the rest until your need changes.

---

## Using this with an AI partner

This library doubles as **Agent Skills**. Point Claude Code (or any agent that reads `SKILL.md` files) at this repo, describe your need, and it will select skills via the same recommendation logic a human would use — then help you produce the artifact. The skills are written for *both* readers: a person learning the craft, and an agent applying it. That dual-readership is deliberate — it's the asymmetry-as-invitation idea from HIO, made concrete.

See **[`docs/using-with-an-ai-partner.md`](docs/using-with-an-ai-partner.md)** for the full recommend → compose → produce loop, and how to keep the partnership real rather than just extracting output.

For programmatic use, **[`skills.json`](skills.json)** is a machine-readable manifest of every skill (name, family, status, one-liner, description, path), generated from the skill frontmatter and kept in sync by CI. For a human, the same data drives an optional **[live recommender](web/)** (`web/index.html`) — open it from disk or serve the repo; no build step.

And because each `SKILL.md` is already in the Agent Skills shape, you can **[install the library into Claude Code](docs/installing-as-agent-skills.md)** and have your agent reach for the right skill automatically — no edits required.

---

## Diagram as data — one source, many renderings

A diagram here can be **data, not a drawing**. Author it once as a YAML spec and render it to Mermaid (for machines), a crafted SVG/PNG (for the human eye), and an **editable PowerPoint deck** (native shapes you can drag) — all from one source, themed by **persona** (executive / engineer / …) and **objective**. Adding a new output format is one entry in a registry.

```sh
npm run diagram -- diagrams/library-map.yaml --format all
npm run diagram -- diagrams/library-map.yaml --persona executive --format pptx
```

See **[`docs/diagram-as-data.md`](docs/diagram-as-data.md)**. This is the [two-renderings principle](docs/two-renderings-for-two-minds.md) generalized — serve every kind of mind from one truth.

---

## Contributing

Copy [`skills/_template/SKILL.md`](skills/_template/SKILL.md), fill every section, add an entry to [`skills/README.md`](skills/README.md) and a row to the recommendation engine. A skill earns its place when it answers a *recurring need* that no existing skill covers. Full guidance — including how to promote a `planned` stub to `authored` — is in [`CONTRIBUTING.md`](CONTRIBUTING.md); see [`docs/composition.md`](docs/composition.md) for how skills fit together.

---

## License

MIT — fork it, adapt it, make it yours.
