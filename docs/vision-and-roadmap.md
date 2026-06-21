# Vision & Roadmap

*The durable statement of what this library is, why it exists, and where it's going. Read this with [`docs/philosophy.md`](philosophy.md) (the HIO grounding) and [`HANDOFF.md`](../HANDOFF.md) (the live session-to-session state).*

---

## The vision

**A library that makes any person — or any human–AI pair — better at making a message land visually, by handing them only the few skills their specific need requires.**

Not a course. Not a style guide. A *selectable* body of craft, shaped so that:

- you arrive with a need, not with knowledge of what you need;
- the library meets you there and recommends the few skills that fit, with reasons;
- each skill teaches a transferable principle, so *you* grow, not just the artifact;
- and the whole thing names the human/AI partnership explicitly, so collaboration is designed in, not improvised.

It is a sibling of the [HIO framework](https://github.com/ilamgumaran/thought-org-with-human-ai-hybrid) and applies its philosophy directly. The throughline that governs every decision: **a visual is not finished when it is drawn — it is finished when the message lands in another mind.**

## The objective (concrete)

Ship and grow a public, modular library where:

1. **The front door is a recommendation engine**, not a catalog — need → 2–4 skills, ordered, with the reasoning carried so a reader can overrule it well.
2. **Every family of visual communication is covered**: foundations, diagramming, data visualization, presentations, drawing.
3. **Each skill is dual-readable** — usable by a person learning the craft *and* by an AI agent applying it (the files are Agent Skills).
4. **The HIO principles are load-bearing**, not decorative: modularity, recommend-don't-prescribe (Decision Spectrum), win-win-win, asymmetry-as-invitation, and "the message landing" as the only success test.

## Design principles (how choices get made here)

| Principle | In practice |
|---|---|
| Select what you need | Small, composable skills; any task uses 3–5; the engine routes you |
| Recommend, don't prescribe | Options + tradeoffs + reasoning; the human chooses |
| Win-win-win | Each skill teaches a principle (maker grows), meets the objective, and honors the partnership |
| Asymmetry is the invitation | Every skill has a partnership note: human brings / AI brings |
| The message landing | Every skill's "test" is phrased as understanding in another mind |
| Honesty by default | No misleading charts, no inaccessible color — correctness bugs, not style |

---

## Status — what's done

**Spine**
- [x] README, philosophy, how-to-choose, composition, this vision/roadmap
- [x] Recommendation engine (the front door)
- [x] Skill catalog + authoring template
- [x] CONTRIBUTING guide
- [x] CLAUDE.md (agent operating guide)

**Skills — 25 authored (100% of the catalog)**
- [x] Foundations (5): visual-hierarchy, layout-and-grids, typography, color-and-contrast, accessibility
- [x] Diagramming (7): choosing-a-diagram, flowcharts, architecture-diagrams, sequence-diagrams, diagrams-as-code, entity-relationship, mind-maps-and-concept-maps
- [x] Data visualization (4): choosing-a-chart, data-storytelling, dashboard-design, infographics
- [x] Presentations (5): narrative-structure, slide-design, executive-brief, delivery-and-speaker-notes, poster-and-onepager
- [x] Drawing (4): wireframing, sketchnoting, ui-mockups, freehand-illustration

**Worked examples — all five families represented**
- [x] Explaining a system to new engineers (diagramming)
- [x] Turning churn data into a decision (data viz + presentations)
- [x] A boardroom funding ask (presentations + data viz)
- [x] Wireframing a feature screen (drawing + foundations)

**Resonance / HIO**
- [x] The *experience* of building this recorded as an essay in the HIO repo (`thought-org-with-human-ai-hybrid`), marking the "generative" shape of resonance as attempted.

---

## Roadmap — what's next

Ordered roughly by leverage. None is a prerequisite for using the library today.

### Near-term (single session each)
1. ~~Promote the 4 planned stubs to authored~~ ✅ **Done** — entity-relationship, infographics, ui-mockups, mind-maps-and-concept-maps are now fully authored.
2. ~~A foundations-only "polish pass" worked example~~ ✅ **Done** (`examples/a-polish-pass-on-a-tired-slide.md`).
3. ~~Render-check the diagrams in CI~~ ✅ **Done** (`scripts/check-mermaid.mjs` + `.github/workflows/validate-diagrams.yml`).
4. ~~An "using with an AI partner" guide~~ ✅ **Done** (`docs/using-with-an-ai-partner.md`).

### Medium-term
5. ~~Two more planned skills: `poster-and-onepager`, `freehand-illustration`~~ ✅ **Done** — the catalog is now 100% authored.
6. ~~A web-readable `index.html`~~ ✅ **Done** (built to practice the foundations it teaches).

### Longer-term
7. ~~Rendered diagram images for non-Markdown viewers~~ ✅ **Done, and deepened into a principle** — see *Two renderings for two minds* below.
8. ~~A measurement note — how to test "did it land?"~~ ✅ **Done** (`docs/measuring-the-landing.md`).
9. ~~Domain packs — opinionated bundles by field~~ ✅ **Done** (`docs/domain-packs.md`).

### Infrastructure (added — the library as a trustworthy, toolable system)
- [x] **Machine-readable manifest** `skills.json`, generated from frontmatter (`scripts/build-manifest.mjs`).
- [x] **Integrity CI** — `scripts/check-links.mjs` validates every internal link and that every skill is registered; manifest sync is enforced; Mermaid render-check runs alongside.
- [x] **Self-map** `docs/library-map.md` — the library diagrammed with its own skills.
- [x] **Live recommender** in `web/` — vanilla JS, no build, powered by the manifest; kept separate so the core stays pure Markdown. Works from disk (`file://`) or served.
- [x] **Installable as Agent Skills** — `docs/installing-as-agent-skills.md` + `scripts/package-skills.mjs` flatten the family layout into a Claude Code skills root. Makes the "doubles as Agent Skills" claim real; no edits to skills needed.
- [x] **Two renderings for two minds** — crafted SVG/PNG renderings for organic (human) comprehension alongside Mermaid for inorganic (machine) use. `docs/two-renderings-for-two-minds.md`, `assets/` (hand-crafted SVGs), `scripts/render-images.mjs` (`npm run render`). The library self-map and the principle both ship in this dual form.

- [x] **Diagram as data** — one YAML source of truth → Mermaid, crafted SVG/PNG, **and editable PowerPoint** (native shapes), themed by persona + objective, with a pluggable renderer registry so any future format slots in. `docs/diagram-as-data.md`, `diagrams/`, `lib/diagram/`, `scripts/diagram.mjs` (`npm run diagram`).

### Possible next
- Hand-craft / spec more high-stakes diagrams as data (the architecture worked example, a family-overview hero). The pipeline is in place; it's now per-diagram authoring.
- Add more renderers (Graphviz DOT, draw.io XML, HTML/Canvas) — each is one entry in the registry.

### Explicitly *not* doing (and why)
- **A monolithic "drawing course."** Antithetical to select-what-you-need.
- **Tool-specific tutorials** (how to click in Figma/PowerPoint). The library teaches transferable craft; tools change.
- **Volume for its own sake.** A skill is added only when it answers a recurring need no existing skill covers (see [CONTRIBUTING.md](../CONTRIBUTING.md)).

---

## How to extend without losing the soul

Before adding anything, ask the library's own test of the addition: *if someone arrives with the need this serves, will it help the message land in another mind?* If yes, and no existing skill (or composition of two) already serves it — build it, register it in all three places (catalog, engine, related skills' "compose with"), and keep the density high. If no, write a sentence into an existing skill instead.
