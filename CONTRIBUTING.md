# Contributing

Thanks for wanting to extend this library. It grows the way it's meant to be used: **add what answers a real, recurring need** — not volume for its own sake. A beautiful artifact that confuses has failed; the same is true of a skill nobody reaches for.

## Adding a skill

A new skill earns its place when it answers a *recurring need* that no existing skill covers. If the need is already served by composing two existing skills, write that into their **Compose with** sections instead of adding a new file.

1. Copy [`skills/_template/SKILL.md`](skills/_template/SKILL.md) into the right family folder.
2. Fill **every** section. The non-negotiable ones:
   - **Frontmatter** `description` with an explicit *"Use when…"* trigger (both a person and an AI agent must be able to match a need to it).
   - **The partnership note** — what the human brings vs. what an AI partner brings. This is the soul of the library; don't skip it.
   - **The test** — phrased as *the message landing in another mind*, never as how the artifact looks.
3. Register it in **three** places so it's discoverable:
   - the [catalog](skills/README.md),
   - the [recommendation engine](recommend/recommendation-engine.md) (which row/need routes to it),
   - the **Compose with** sections of related skills.
4. Regenerate the manifest: `node scripts/build-manifest.mjs` (updates [`skills.json`](skills.json) and `web/skills-data.js`). Skills are installable as Claude Code Agent Skills via `node scripts/package-skills.mjs` — see [installing-as-agent-skills](docs/installing-as-agent-skills.md).
5. If you ship a diagram, you have two good options. For a quick or one-off diagram, prefer [diagrams-as-code](skills/diagramming/diagrams-as-code/) (Mermaid). For a diagram that needs to render many ways — a crafted image *and* an editable PowerPoint *and* Mermaid, themed per audience — author it as **[diagram-as-data](docs/diagram-as-data.md)**: one YAML spec in [`diagrams/`](diagrams/), then `npm run diagram -- diagrams/<name>.yaml --format all`. Either way, for a diagram that's *a face*, also produce an **organic rendering** and *look at the PNG* — iterate on balance and symmetry until it feels right ([two renderings for two minds](docs/two-renderings-for-two-minds.md)).

**CI enforces all of this** on push and PR (see [`.github/workflows/validate-diagrams.yml`](.github/workflows/validate-diagrams.yml)): every ```mermaid block must render, every internal link must resolve, every skill must be registered in the catalog, and `skills.json` must be in sync. Run the checks locally first:

```sh
node scripts/check-links.mjs       # links resolve + every skill registered
node scripts/build-manifest.mjs --check   # manifest in sync
node scripts/check-mermaid.mjs     # diagrams render (needs: npm i -g @mermaid-js/mermaid-cli)
```

## Promoting a `planned` skill to `authored`

Several skills are scaffolded stubs marked `status: planned`. To complete one: fill the craft sections (principles, process, recipes, common mistakes) to the depth of an authored skill, flip the frontmatter to `status: authored`, and update the status in the catalog.

## Style

- **Dual readership.** Every skill is read by a person learning the craft *and* an agent applying it. Write for both.
- **Density over length.** Match the existing skills: tight, high-signal, no filler. Cut anything that doesn't help the message land.
- **Recommend, don't prescribe.** Offer options with tradeoffs and carry the reasoning, so a reader can overrule you well.
- **Honesty by default.** No misleading charts, no inaccessible color. These are correctness bugs, not style choices.

## Adding a worked example

Examples show the library in motion. A good one takes a *real need* through the three questions → the recommendation engine → composed skills → a finished artifact → the test, and is explicit about the **partnership split**. See [`examples/`](examples/).

## The bar

Before opening a PR, ask the library's own test of your contribution: *if someone arrives with the need this serves, will this help the message land in another mind?* If yes, send it.
