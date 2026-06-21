# CLAUDE.md — Visual Communication Skills

> **Resuming this project?** Read [`HANDOFF.md`](HANDOFF.md) first (live state + what's next), then [`docs/vision-and-roadmap.md`](docs/vision-and-roadmap.md) (durable vision + full task list).

## What this repo is

A modular library of **Agent Skills** for drawing and presentations — every form of visual communication. It is a sibling of the [HIO framework](https://github.com/ilamgumaran/thought-org-with-human-ai-hybrid) family and applies HIO philosophy (see [`docs/philosophy.md`](docs/philosophy.md)).

## How to operate here

When a user arrives with a visual-communication need:

1. **Recommend before you produce.** Open [`recommend/recommendation-engine.md`](recommend/recommendation-engine.md), match the user's need to a row, and name the 2–4 skills that fit — *with the reason each fits*. Do not dump the whole catalog.
2. **Confirm the landing target first.** Before drawing anything, establish: who is the audience, what is the single thing they must take away, and where will it be seen (screen, print, wall, phone). Most weak visuals fail here, not in execution.
3. **Apply the skill, teach the principle.** Produce the artifact, but also surface the transferable principle so the human grows (HIO win-win-win). Don't just hand over output.
4. **Name the partnership.** Each skill has a partnership note — what the human brings vs. what you bring. Lean into your side (generation, consistency, convention memory, accessibility checks) and defer to the human's side (taste, audience read, which insight matters, the cut).
5. **Recommend, don't prescribe.** Chart/diagram/layout choices are reversible. Offer options with tradeoffs and let the human choose. Carry your reasoning so they can overrule it well.
6. **Measure the landing.** Success is "the audience got it," not "it looks polished." Pressure-test every artifact against the one takeaway.

## Skill format

Every skill is a `SKILL.md` with YAML frontmatter (`name`, `description`) and a fixed body: when it fits / when it doesn't, the partnership note, the craft (principles + process + recipes + mistakes), and what to compose it with. The template is [`skills/_template/SKILL.md`](skills/_template/SKILL.md).

## Default output conventions

- **Diagrams**: prefer **diagrams-as-code** (Mermaid / Graphviz / PlantUML) so they are versionable and diffable, unless the user needs freeform layout.
- **Charts**: state the chart type and *why* before generating; default to the simplest chart that reveals the insight.
- **Slides**: one idea per slide; the headline is the takeaway, not the topic.
- **Accessibility is not optional**: check color contrast, never encode meaning in color alone, always provide text alternatives.

## Key references

| Resource | Path |
|---|---|
| **Resume here** (live session state) | `HANDOFF.md` |
| Vision & roadmap (done / to-do) | `docs/vision-and-roadmap.md` |
| Recommendation engine (start here) | `recommend/recommendation-engine.md` |
| Philosophy / HIO grounding | `docs/philosophy.md` |
| How recommendation logic works | `docs/how-to-choose.md` |
| Composing skills into deliverables | `docs/composition.md` |
| Using the library with an AI partner | `docs/using-with-an-ai-partner.md` |
| Measuring the landing (every skill's test) | `docs/measuring-the-landing.md` |
| Domain packs (starting sets by role) | `docs/domain-packs.md` |
| The library, mapped (self-map diagram) | `docs/library-map.md` |
| Two renderings for two minds (organic vs inorganic) | `docs/two-renderings-for-two-minds.md` |
| Hand-crafted images (SVG source + PNG) | `assets/` (render: `npm run render`) |
| Diagram-as-data (1 YAML → Mermaid · SVG/PNG · editable PPTX) | `docs/diagram-as-data.md`, `diagrams/`, `lib/diagram/` (`npm run diagram`) |
| Machine-readable manifest | `skills.json` (generated — `node scripts/build-manifest.mjs`) |
| Install as Claude Code Agent Skills | `docs/installing-as-agent-skills.md` (`node scripts/package-skills.mjs`) |
| Contributing / adding a skill | `CONTRIBUTING.md` |
| Worked examples | `examples/` |
| Full skill catalog | `skills/README.md` |
