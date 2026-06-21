// Render the model to Mermaid (diagrams-as-code) — the inorganic rendering:
// auto-laid, diff-able, exact. Layout geometry is ignored; Mermaid lays out.

function esc(s = "") {
  return String(s).replace(/"/g, "&quot;");
}

function wrap(node) {
  const label = node.sublabel ? `${esc(node.label)}<br/><small>${esc(node.sublabel)}</small>` : esc(node.label);
  switch (node.shape) {
    case "pill":    return `${node.id}(["${label}"])`;
    case "diamond": return `${node.id}{"${label}"}`;
    default:        return `${node.id}["${label}"]`; // rect, band
  }
}

export function toMermaid(model) {
  const dir = model.meta.direction ?? "TD";
  const lines = [`flowchart ${dir}`];
  const declared = new Set();
  const decl = (n) => { if (!declared.has(n.id)) { lines.push(`    ${wrap(n)}`); declared.add(n.id); } };
  const byId = Object.fromEntries(model.nodes.map((n) => [n.id, n]));

  for (const e of model.edges) {
    decl(byId[e.from]); decl(byId[e.to]);
    const arrow = e.dash ? "-.->" : "-->";
    const lbl = e.label ? `|${esc(e.label)}|` : "";
    lines.push(`    ${e.from} ${arrow}${lbl} ${e.to}`);
  }
  // include any unconnected nodes
  for (const n of model.nodes) decl(n);
  return lines.join("\n") + "\n";
}
