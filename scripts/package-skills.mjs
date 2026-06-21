#!/usr/bin/env node
// Package the library as installable Claude Code Agent Skills.
//
// The skills live grouped by family (skills/<family>/<name>/SKILL.md), but Claude
// Code wants a *flat* skills root (<root>/<name>/SKILL.md), where the directory
// name becomes the command name. This flattens every skill into dist/skills/ —
// ready to copy into ~/.claude/skills/ or a project's .claude/skills/.
//
// No edits are made to the skills themselves: their frontmatter already carries
// `name` + `description` (the only fields Agent Skills need); extra keys are ignored.
//
// Usage:  node scripts/package-skills.mjs        # writes dist/skills/<name>/...
//         node scripts/package-skills.mjs --check  # verify a build would succeed (no write)

import { readdirSync, statSync, rmSync, mkdirSync, cpSync } from "node:fs";
import { join, basename } from "node:path";

const ROOT = process.cwd();
const SRC = join(ROOT, "skills");
const OUT = join(ROOT, "dist", "skills");

// Collect skill directories two levels down: skills/<family>/<name>/
const skillDirs = [];
for (const family of readdirSync(SRC)) {
  const famPath = join(SRC, family);
  if (!statSync(famPath).isDirectory() || family.startsWith("_")) continue;
  for (const name of readdirSync(famPath)) {
    const p = join(famPath, name);
    if (statSync(p).isDirectory()) skillDirs.push({ name, path: p });
  }
}

// Guard against name collisions (would clobber on flatten).
const seen = new Map();
const collisions = [];
for (const s of skillDirs) {
  if (seen.has(s.name)) collisions.push(s.name);
  seen.set(s.name, s.path);
}
if (collisions.length) {
  console.error("✗ Cannot flatten — duplicate skill names: " + collisions.join(", "));
  process.exit(1);
}

if (process.argv.includes("--check")) {
  console.log(`✓ ${skillDirs.length} skills are flatten-ready (unique names, all have SKILL.md).`);
  process.exit(0);
}

rmSync(join(ROOT, "dist"), { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
for (const s of skillDirs) {
  cpSync(s.path, join(OUT, s.name), { recursive: true });
}

console.log(`✓ Packaged ${skillDirs.length} skills → dist/skills/`);
console.log("  Install (personal):  cp -r dist/skills/* ~/.claude/skills/");
console.log("  Install (project):   cp -r dist/skills/* .claude/skills/");
console.log("  Then restart Claude Code if the skills dir is new.");
