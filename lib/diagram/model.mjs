// Load a YAML diagram spec and turn it into a concrete, renderer-agnostic MODEL:
// every node gets resolved styles + absolute geometry, every edge gets a routed
// polyline + arrow. Renderers (mermaid/svg/pptx/…) consume the model and never
// re-implement layout or theming.

import { readFileSync } from "node:fs";
import { parse } from "yaml";
import { resolveTheme } from "./theme.mjs";

const TOL = 2;

function nodeSize(node, style) {
  const w = node.w ?? style.w ?? 180;
  const h = node.h ?? style.h ?? (node.sublabel ? 78 : 56);
  return { w, h };
}

// Simple, deterministic layout: rows of horizontally-centered nodes, top to
// bottom. Per-node `at: {x, y}` overrides placement (freeform escape hatch).
function layout(spec, nodesById) {
  const width = spec.canvas?.width ?? 960;
  const padding = spec.canvas?.padding ?? 40;
  const rowGap = spec.layout?.rowGap ?? 36;
  const colGap = spec.layout?.colGap ?? 30;
  const hasHeader = !!spec.meta?.title;
  let y = padding + (hasHeader ? 78 : 0);

  for (const row of spec.layout?.rows ?? []) {
    const ids = Array.isArray(row) ? row : [row];
    const items = ids.map((id) => nodesById[id]).filter(Boolean);
    const rowH = Math.max(...items.map((n) => n._h));
    const totalW = items.reduce((s, n) => s + n._w, 0) + colGap * (items.length - 1);
    let x = (width - totalW) / 2;
    for (const n of items) {
      n.x = x;
      n.y = y + (rowH - n._h) / 2;
      x += n._w + colGap;
    }
    y += rowH + rowGap;
  }

  // explicit overrides
  for (const n of Object.values(nodesById)) {
    if (n.at) { n.x = n.at.x; n.y = n.at.y; }
  }

  for (const n of Object.values(nodesById)) {
    n.w = n._w; n.h = n._h;
    n.cx = n.x + n.w / 2;
    n.cy = n.y + n.h / 2;
  }

  const maxBottom = Math.max(...Object.values(nodesById).map((n) => n.y + n.h));
  return { width, height: Math.round(maxBottom + padding), padding };
}

function routeEdge(from, to, kind) {
  const fBottom = { x: from.cx, y: from.y + from.h };
  const fTop = { x: from.cx, y: from.y };
  const fLeft = { x: from.x, y: from.cy };
  const fRight = { x: from.x + from.w, y: from.cy };
  const tTop = { x: to.cx, y: to.y };
  const tLeft = { x: to.x, y: to.cy };

  let points;
  if (kind === "back" || to.cy < from.cy - 10) {
    // target is above: route out the left side, up, and back in
    const leftX = Math.min(from.x, to.x) - 54;
    points = [fLeft, { x: leftX, y: from.cy }, { x: leftX, y: to.cy }, tLeft];
  } else if (Math.abs(from.cy - to.cy) < 10) {
    // same row: straight horizontal
    points = [fRight, tLeft];
  } else {
    // target below: vertical, elbow if not column-aligned
    if (Math.abs(from.cx - to.cx) < TOL) {
      points = [fBottom, tTop];
    } else {
      const midY = (fBottom.y + tTop.y) / 2;
      points = [fBottom, { x: from.cx, y: midY }, { x: to.cx, y: midY }, tTop];
    }
  }
  const a = points[points.length - 2];
  const b = points[points.length - 1];
  return { points, arrowAt: b, arrowDir: { dx: b.x - a.x, dy: b.y - a.y }, labelPos: midpoint(points[0], points[1]) };
}

function midpoint(a, b) {
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
}

export function buildModel(specPath, { persona = "default", objective = "explain" } = {}) {
  const spec = parse(readFileSync(specPath, "utf8"));
  const theme = resolveTheme(persona ?? spec.meta?.audience, objective ?? spec.meta?.objective);

  // resolve nodes
  const nodesById = {};
  for (const [id, raw] of Object.entries(spec.nodes ?? {})) {
    const styleName = raw.style ?? theme.defaults.node.style;
    const style = theme.nodeStyles[styleName] ?? theme.nodeStyles.step1;
    const node = { id, ...raw, shape: raw.shape ?? theme.defaults.node.shape, style };
    const { w, h } = nodeSize(raw, style);
    node._w = w; node._h = h;
    nodesById[id] = node;
  }

  const canvas = layout(spec, nodesById);

  // resolve edges
  const edges = (spec.edges ?? []).map((e) => {
    const es = theme.edgeStyles[e.style] ?? theme.edgeStyles.default;
    const r = routeEdge(nodesById[e.from], nodesById[e.to], e.style);
    return { ...e, ...es, ...r };
  });

  return {
    meta: spec.meta ?? {},
    theme,
    font: theme.font,
    palette: theme.palette,
    canvas,
    header: spec.meta?.title
      ? { title: spec.meta.title, kicker: spec.meta.kicker, size: theme.title.size, kickerSize: theme.title.kickerSize }
      : null,
    nodes: Object.values(nodesById),
    edges,
  };
}
