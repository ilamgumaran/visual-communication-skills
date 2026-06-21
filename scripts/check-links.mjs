#!/usr/bin/env node
// Integrity check for the library:
//   1. Every relative Markdown link resolves to a real file or directory.
//   2. Every skill (each SKILL.md) is registered in the catalog (skills/README.md).
// Fails the build on any broken link or unregistered skill. Run locally with
//   node scripts/check-links.mjs

import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { join, dirname, resolve, relative, extname } from "node:path";

const ROOT = process.cwd();
const SKIP = new Set([".git", "node_modules", "dist"]); // dist = flattened build artifact

function walk(dir) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    if (SKIP.has(entry)) continue;
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

/** Strip fenced code blocks so code samples don't produce false-positive links. */
function stripCode(md) {
  return md.replace(/```[\s\S]*?```/g, "").replace(/`[^`]*`/g, "");
}

/** Extract markdown link targets [text](target). */
function links(md) {
  const re = /\[[^\]]*\]\(([^)]+)\)/g;
  const out = [];
  let m;
  while ((m = re.exec(md)) !== null) out.push(m[1].trim());
  return out;
}

const allFiles = walk(ROOT);
const problems = [];

// 1. Link resolution (skip the authoring template — it contains placeholders)
for (const file of allFiles.filter((f) => extname(f) === ".md" && !f.includes("_template"))) {
  const md = stripCode(readFileSync(file, "utf8"));
  for (const target of links(md)) {
    if (/^(https?:|mailto:|#)/.test(target)) continue; // external or pure anchor
    const clean = target.split("#")[0];
    if (!clean) continue; // was a pure anchor
    const resolved = resolve(dirname(file), clean);
    if (!existsSync(resolved)) {
      problems.push(`broken link  ${relative(ROOT, file)}  ->  ${target}`);
    }
  }
}

// 2. Catalog completeness — every skill registered in skills/README.md
const catalogPath = join(ROOT, "skills", "README.md");
const catalog = readFileSync(catalogPath, "utf8");
const skillsDir = join(ROOT, "skills");
const skillDirs = allFiles
  .filter((f) => f.endsWith("SKILL.md") && !f.includes("_template"))
  .map((f) => relative(skillsDir, dirname(f)).split("\\").join("/"));

for (const sd of skillDirs) {
  if (!catalog.includes(sd)) {
    problems.push(`unregistered  skills/${sd}  is not linked in skills/README.md`);
  }
}

if (problems.length) {
  console.error(`\n✗ ${problems.length} integrity problem(s):\n`);
  for (const p of problems) console.error(`  ${p}`);
  console.error("");
  process.exit(1);
}

console.log(`✓ Integrity OK — all relative links resolve; all ${skillDirs.length} skills are registered.`);
