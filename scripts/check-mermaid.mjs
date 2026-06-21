#!/usr/bin/env node
// Validate every ```mermaid fenced block in the repo's Markdown by rendering it
// with mermaid-cli (mmdc). A broken diagram fails the build, like broken code.
//
// Usage:  node scripts/check-mermaid.mjs
// Requires: @mermaid-js/mermaid-cli on PATH as `mmdc` (the CI workflow installs it).
// Locally:  npm install -g @mermaid-js/mermaid-cli   (needs a headless Chrome)

import { readdirSync, readFileSync, writeFileSync, mkdtempSync, statSync } from "node:fs";
import { join, extname } from "node:path";
import { tmpdir } from "node:os";
import { execFileSync } from "node:child_process";

const ROOT = process.cwd();
const SKIP = new Set([".git", "node_modules", ".github", "dist"]);

/** Recursively collect all .md files. */
function markdownFiles(dir) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    if (SKIP.has(entry)) continue;
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) out.push(...markdownFiles(full));
    else if (extname(entry) === ".md") out.push(full);
  }
  return out;
}

/** Extract fenced ```mermaid blocks from a markdown string. */
function mermaidBlocks(md) {
  const re = /```mermaid\s*\n([\s\S]*?)```/g;
  const blocks = [];
  let m;
  while ((m = re.exec(md)) !== null) blocks.push(m[1]);
  return blocks;
}

const tmp = mkdtempSync(join(tmpdir(), "mmd-"));
const puppeteerCfg = join(tmp, "puppeteer.json");
writeFileSync(puppeteerCfg, JSON.stringify({ args: ["--no-sandbox"] }));

let total = 0;
const failures = [];

for (const file of markdownFiles(ROOT)) {
  const blocks = mermaidBlocks(readFileSync(file, "utf8"));
  blocks.forEach((code, i) => {
    total++;
    const input = join(tmp, `d-${total}.mmd`);
    const output = join(tmp, `d-${total}.svg`);
    writeFileSync(input, code);
    try {
      execFileSync("mmdc", ["-i", input, "-o", output, "-p", puppeteerCfg, "-q"], {
        stdio: ["ignore", "ignore", "pipe"],
      });
    } catch (err) {
      failures.push({ file, block: i + 1, message: (err.stderr || err.message || "").toString().trim() });
    }
  });
}

if (failures.length) {
  console.error(`\n✗ ${failures.length} of ${total} Mermaid diagram(s) failed to render:\n`);
  for (const f of failures) {
    console.error(`  ${f.file}  (block #${f.block})`);
    if (f.message) console.error(`    ${f.message.split("\n").join("\n    ")}\n`);
  }
  process.exit(1);
}

console.log(`✓ All ${total} Mermaid diagram(s) rendered successfully.`);
