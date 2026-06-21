#!/usr/bin/env node
// Render every hand-crafted SVG in assets/ to a matching PNG (raster export for
// contexts that can't show SVG). The SVG is the source of truth — versionable
// *and* art-directed; the PNG is generated, never hand-edited.
//
//   npm run render            # writes assets/<name>.png for each assets/<name>.svg
//
// The library's stance: Mermaid = the inorganic-intelligence rendering (auto-laid,
// diff-able); the crafted SVG/PNG = the organic-intelligence rendering (symmetry,
// balance, and feel are the comprehension mechanism for human minds).

import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, extname, basename } from "node:path";
import { Resvg } from "@resvg/resvg-js";

const ASSETS = join(process.cwd(), "assets");
const SCALE = 2; // render at 2x for crisp raster on high-DPI screens

let count = 0;
for (const file of readdirSync(ASSETS)) {
  if (extname(file) !== ".svg") continue;
  const svg = readFileSync(join(ASSETS, file), "utf8");
  const resvg = new Resvg(svg, {
    fitTo: { mode: "zoom", value: SCALE },
    font: { defaultFontFamily: "DejaVu Sans", loadSystemFonts: true },
    background: "white",
  });
  const png = resvg.render().asPng();
  const out = basename(file, ".svg") + ".png";
  writeFileSync(join(ASSETS, out), png);
  console.log(`✓ ${file} → ${out} (${(png.length / 1024).toFixed(0)} KB)`);
  count++;
}
console.log(count ? `\nRendered ${count} image(s).` : "No SVGs found in assets/.");
