#!/usr/bin/env node
// Render one diagram spec to many formats from a single source of truth.
//
//   node scripts/diagram.mjs <spec.yaml> [options]
//     --format all|mermaid,svg,png,pptx   (default: all)
//     --persona default|executive|engineer
//     --objective explain|persuade|report
//     --out <dir>                          (default: alongside the spec, in build/)
//
// Example:
//   node scripts/diagram.mjs diagrams/library-map.yaml --format all
//   node scripts/diagram.mjs diagrams/library-map.yaml --persona executive --format pptx

import { mkdirSync, writeFileSync } from "node:fs";
import { join, dirname, basename } from "node:path";
import { Resvg } from "@resvg/resvg-js";
import { buildModel, RENDERERS } from "../lib/diagram/index.mjs";
import { toSvg } from "../lib/diagram/renderers/svg.mjs";

function arg(name, def) {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 && process.argv[i + 1] ? process.argv[i + 1] : def;
}

const specPath = process.argv[2];
if (!specPath || specPath.startsWith("--")) {
  console.error("Usage: node scripts/diagram.mjs <spec.yaml> [--format all] [--persona X] [--objective Y] [--out dir]");
  process.exit(1);
}

const persona = arg("persona", "default");
const objective = arg("objective", "explain");
const formatsArg = arg("format", "all");
const formats = formatsArg === "all" ? ["mermaid", "svg", "png", "pptx"] : formatsArg.split(",");
const outDir = arg("out", join(dirname(specPath), "build"));
mkdirSync(outDir, { recursive: true });

const model = buildModel(specPath, { persona, objective });
const id = model.meta.id || basename(specPath).replace(/\.ya?ml$/, "");
const suffix = (persona !== "default" ? `.${persona}` : "") + (objective !== "explain" ? `.${objective}` : "");
const base = id + suffix;

console.log(`${base}  (persona=${persona}, objective=${objective})`);
for (const fmt of formats) {
  const out = join(outDir, `${base}.${fmt === "png" ? "png" : RENDERERS[fmt]?.ext ?? fmt}`);
  if (fmt === "png") {
    const svg = toSvg(model);
    const png = new Resvg(svg, { fitTo: { mode: "zoom", value: 2 }, font: { loadSystemFonts: true, defaultFontFamily: model.font.family }, background: "white" }).render().asPng();
    writeFileSync(out, png);
  } else if (RENDERERS[fmt]) {
    const r = RENDERERS[fmt];
    if (r.kind === "file") await r.render(model, out);
    else writeFileSync(out, r.render(model));
  } else {
    console.error(`  ! unknown format: ${fmt}`); continue;
  }
  console.log(`  ✓ ${out}`);
}
