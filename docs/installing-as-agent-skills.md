# Installing as Claude Code Agent Skills

These skills aren't only for reading — every `SKILL.md` is already in the shape Claude Code's [Agent Skills](https://code.claude.com/docs/en/skills) expect, so you can install the library and have Claude reach for the right skill automatically when your request calls for it.

**No edits to the skills are needed.** Agent Skills look for `name` + `description` in the frontmatter (the description is what tells Claude when to use a skill) — both are already there. The extra keys this library adds (`family`, `status`) are simply ignored.

---

## The one thing to know first

Claude Code loads skills from a **flat** skills root — `<root>/<skill-name>/SKILL.md`, where **the directory name becomes the command name** (`/visual-hierarchy`, `/choosing-a-chart`, …). This library groups skills by family (`skills/foundations/visual-hierarchy/…`), so installing is just **flattening** that one level. All 25 skill folder names are unique, so flattening is safe.

## Install — the no-build way (one line)

From the repo root, copy every skill up one level into your skills directory:

```sh
# Personal (available in every project):
mkdir -p ~/.claude/skills && cp -r skills/*/*/ ~/.claude/skills/

# …or Project (shared with your repo, committable):
mkdir -p .claude/skills && cp -r skills/*/*/ .claude/skills/
```

`skills/*/*/` expands to each `skills/<family>/<name>/` folder; copying them in drops each `<name>/SKILL.md` directly under the skills root, exactly as Claude Code wants.

> **Restart note:** if the skills directory didn't exist when your Claude Code session started, restart the session so it begins watching the new directory.

## Install — the packaged way (an artifact)

If you'd rather produce a clean, reviewable bundle first:

```sh
node scripts/package-skills.mjs          # writes dist/skills/<name>/SKILL.md (flat)
cp -r dist/skills/* ~/.claude/skills/    # or .claude/skills/ for a project
```

`dist/` is a build artifact (git-ignored). Run `node scripts/package-skills.mjs --check` to verify a build would succeed without writing anything.

## Don't want all 25 in context?

Every installed skill's *description* loads into Claude's context so it knows what's available (the body only loads when a skill is actually used). 25 is modest, but if you want a tighter set, install a **[domain pack](domain-packs.md)** instead of everything — copy just the handful of skill folders your role leans on. For example, a platform engineer might install only the diagramming skills:

```sh
cp -r skills/diagramming/*/ ~/.claude/skills/
```

You can also scope an individual skill with frontmatter (these are standard Agent Skills fields you may add):

- `disable-model-invocation: true` — keep it installed but don't let Claude auto-load it (you still invoke it with `/<name>`).
- `paths: ["**/*.md", "docs/**"]` — only auto-activate when you're working on matching files.

## Verifying it worked

In a Claude Code session after installing, type `/` and you should see the skill commands (e.g. `/choosing-a-chart`). Or just describe a need — "help me show how this system is structured" — and Claude should pull in `choosing-a-diagram` / `architecture-diagrams` on its own. That's the same **recommend → compose → produce** loop described in [using the library with an AI partner](using-with-an-ai-partner.md), now running natively.

## A note on cross-links

When flattened, the **Compose with** links inside each skill (which point to sibling skills by relative path) won't resolve as files — that's fine, they're reading aids, and the craft in each skill is self-contained. For the fully cross-linked experience, read the skills in the [repo](../skills/README.md); for *using* them as agent skills, the flat install is what you want.

---

*This is what the landing page means by "these double as Agent Skills." The library is both a thing you read and a thing your agent runs.*
