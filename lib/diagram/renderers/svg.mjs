// Render the model to a crafted SVG — the organic rendering: soft elevation,
// symmetry, a calm palette. SVG is versionable text; PNG is rendered from it.

const H = (c) => "#" + c;

function arrowHead(at, dir, color) {
  const len = Math.hypot(dir.dx, dir.dy) || 1;
  const ux = dir.dx / len, uy = dir.dy / len;
  const px = -uy, py = ux; // perpendicular
  const base = { x: at.x - ux * 9, y: at.y - uy * 9 };
  const l = { x: base.x + px * 5, y: base.y + py * 5 };
  const r = { x: base.x - px * 5, y: base.y - py * 5 };
  return `<polygon points="${at.x},${at.y} ${l.x.toFixed(1)},${l.y.toFixed(1)} ${r.x.toFixed(1)},${r.y.toFixed(1)}" fill="${H(color)}"/>`;
}

function nodeShape(n, monoSub) {
  const s = n.style;
  const filter = s.shadow ? ' filter="url(#soft)"' : "";
  const out = [];
  if (n.shape === "diamond") {
    const side = Math.min(n.w, n.h) * 0.72;
    const x = n.cx - side / 2, y = n.cy - side / 2;
    out.push(`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${side.toFixed(1)}" height="${side.toFixed(1)}" rx="${(s.radius ?? 16) * 0.8}" fill="${H(s.fill)}" stroke="${H(s.stroke)}" stroke-width="2"${filter} transform="rotate(45 ${n.cx} ${n.cy})"/>`);
  } else {
    const rx = n.shape === "pill" ? n.h / 2 : (s.radius ?? 12);
    out.push(`<rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="${rx}" fill="${H(s.fill)}" stroke="${H(s.stroke ?? s.fill)}"${filter}/>`);
  }
  // text
  const monoFam = monoSub ? ' font-family="DejaVu Sans Mono"' : "";
  const weight = s.weight === "bold" ? ' font-weight="700"' : "";
  if (n.shape === "band") {
    out.push(`<text x="${n.x + 24}" y="${n.cy - (n.sublabel ? 4 : -5)}" font-size="${s.fontSize}"${weight} fill="${H(s.text)}" letter-spacing="1">${n.label}</text>`);
    if (n.sublabel) out.push(`<text x="${n.x + 24}" y="${n.cy + s.subSize + 6}" font-size="${s.subSize}"${monoFam} fill="${H(s.sub)}">${n.sublabel}</text>`);
  } else if (n.sublabel) {
    out.push(`<text x="${n.cx}" y="${n.cy - 3}" text-anchor="middle" font-size="${s.fontSize}"${weight} fill="${H(s.text)}">${n.label}</text>`);
    out.push(`<text x="${n.cx}" y="${n.cy + s.subSize + 5}" text-anchor="middle" font-size="${s.subSize}"${monoFam} fill="${H(s.sub)}">${n.sublabel}</text>`);
  } else {
    out.push(`<text x="${n.cx}" y="${n.cy + s.fontSize / 3}" text-anchor="middle" font-size="${s.fontSize}"${weight} fill="${H(s.text)}">${n.label}</text>`);
  }
  return out.join("\n  ");
}

export function toSvg(model) {
  const { canvas, palette, font } = model;
  const parts = [];
  parts.push(`<svg xmlns="http://www.w3.org/2000/svg" width="${canvas.width}" height="${canvas.height}" viewBox="0 0 ${canvas.width} ${canvas.height}" font-family="${font.family}">`);
  parts.push(`<defs><filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="3" stdDeviation="7" flood-color="#2a3556" flood-opacity="0.12"/></filter></defs>`);
  parts.push(`<rect width="${canvas.width}" height="${canvas.height}" fill="${H(palette.bg)}"/>`);

  if (model.header) {
    const cx = canvas.width / 2;
    if (model.header.kicker)
      parts.push(`<text x="${cx}" y="${canvas.padding + 18}" text-anchor="middle" font-size="${model.header.kickerSize}" letter-spacing="3" font-weight="700" fill="${H(palette.faint)}">${model.header.kicker}</text>`);
    parts.push(`<text x="${cx}" y="${canvas.padding + 18 + model.header.size + 6}" text-anchor="middle" font-size="${model.header.size}" font-weight="700" fill="${H(palette.ink)}">${model.header.title}</text>`);
  }

  // edges first (under nodes)
  for (const e of model.edges) {
    const pts = e.points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
    const dash = e.dash ? ` stroke-dasharray="${e.dash.join(" ")}"` : "";
    parts.push(`<polyline points="${pts}" fill="none" stroke="${H(e.stroke)}" stroke-width="${e.width}" stroke-linejoin="round"${dash}/>`);
    if (e.arrow) parts.push(arrowHead(e.arrowAt, e.arrowDir, e.stroke));
    if (e.label) parts.push(`<text x="${e.labelPos.x.toFixed(1)}" y="${(e.labelPos.y - 8).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="${H(e.labelColor ?? palette.muted)}">${e.label}</text>`);
  }
  // nodes
  for (const n of model.nodes) parts.push(nodeShape(n, model.theme.monoSub));

  parts.push("</svg>");
  return parts.join("\n  ") + "\n";
}
