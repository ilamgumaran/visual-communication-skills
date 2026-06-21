// Public API + renderer registry. Adding a new output format = adding one entry
// here; nothing else in the pipeline changes. That is the whole point: one
// source of truth, many renderings.

import { buildModel } from "./model.mjs";
import { toMermaid } from "./renderers/mermaid.mjs";
import { toSvg } from "./renderers/svg.mjs";
import { toPptx } from "./renderers/pptx.mjs";

export { buildModel };

export const RENDERERS = {
  mermaid: { ext: "mmd", kind: "text", render: (m) => toMermaid(m) },
  svg:     { ext: "svg", kind: "text", render: (m) => toSvg(m) },
  pptx:    { ext: "pptx", kind: "file", render: (m, out) => toPptx(m, out) },
  // `png` is handled by the CLI (renders the svg via resvg) — kept out of the
  // pure registry because it needs a native dependency.
};

export const FORMATS = [...Object.keys(RENDERERS), "png"];
