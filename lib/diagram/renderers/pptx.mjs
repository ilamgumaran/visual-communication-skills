// Render the model to a NATIVE, EDITABLE PowerPoint deck — every node is a real
// PptxGenJS shape (roundRect / diamond / rect) and every edge a real connector
// line with an arrowhead. Open it in PowerPoint and drag the boxes; nothing is
// flattened to an image.

import PptxGenJS from "pptxgenjs";

const SLIDE_W = 13.333, SLIDE_H = 7.5, MARGIN = 0.4;

export async function toPptx(model, outPath) {
  const pptx = new PptxGenJS();
  pptx.defineLayout({ name: "WIDE", width: SLIDE_W, height: SLIDE_H });
  pptx.layout = "WIDE";
  const slide = pptx.addSlide();

  // Fit the design-unit canvas into the slide, preserving aspect ratio.
  const scale = Math.min((SLIDE_W - 2 * MARGIN) / model.canvas.width, (SLIDE_H - 2 * MARGIN) / model.canvas.height);
  const offX = (SLIDE_W - model.canvas.width * scale) / 2;
  const offY = (SLIDE_H - model.canvas.height * scale) / 2;
  const X = (px) => +(offX + px * scale).toFixed(3);
  const Y = (px) => +(offY + px * scale).toFixed(3);
  const S = (px) => +(px * scale).toFixed(3);
  const PT = (px) => Math.max(6, Math.round(px * scale * 72)); // design px -> points

  // Header
  if (model.header) {
    if (model.header.kicker)
      slide.addText(model.header.kicker, { x: 0, y: Y(model.canvas.padding), w: SLIDE_W, h: 0.3, align: "center", fontSize: PT(model.header.kickerSize), bold: true, color: model.palette.faint, charSpacing: 2 });
    slide.addText(model.header.title, { x: 0, y: Y(model.canvas.padding + 22), w: SLIDE_W, h: 0.5, align: "center", fontSize: PT(model.header.size), bold: true, color: model.palette.ink });
  }

  // Edges (under nodes): each polyline segment is its own line shape; the last
  // segment carries the arrowhead.
  for (const e of model.edges) {
    for (let i = 0; i < e.points.length - 1; i++) {
      const a = e.points[i], b = e.points[i + 1];
      const last = i === e.points.length - 2;
      slide.addShape(pptx.ShapeType.line, {
        x: X(a.x), y: Y(a.y), w: S(b.x - a.x), h: S(b.y - a.y),
        line: {
          color: e.stroke, width: Math.max(1, e.width * 0.75),
          dashType: e.dash ? "dash" : "solid",
          endArrowType: last && e.arrow ? "triangle" : "none",
        },
      });
    }
    if (e.label)
      slide.addText(e.label, { x: X(e.labelPos.x) - 0.5, y: Y(e.labelPos.y) - 0.32, w: 1, h: 0.22, align: "center", fontSize: PT(12), bold: true, color: e.labelColor ?? model.palette.muted });
  }

  // Nodes
  for (const n of model.nodes) {
    const s = n.style;
    const common = { x: X(n.x), y: Y(n.y), w: S(n.w), h: S(n.h), fill: { color: s.fill }, line: { color: s.stroke ?? s.fill, width: 1 } };
    if (n.shape === "diamond") {
      slide.addShape(pptx.ShapeType.diamond, common);
    } else if (n.shape === "pill") {
      slide.addShape(pptx.ShapeType.roundRect, { ...common, rectRadius: S(n.h / 2) });
    } else {
      slide.addShape(pptx.ShapeType.roundRect, { ...common, rectRadius: S(s.radius ?? 12) });
    }
    // text (real, editable)
    const runs = [{ text: n.label, options: { fontSize: PT(s.fontSize), bold: s.weight === "bold", color: s.text, breakLine: !!n.sublabel } }];
    if (n.sublabel) runs.push({ text: n.sublabel, options: { fontSize: PT(s.subSize ?? 12), color: s.sub ?? s.text, fontFace: model.theme.monoSub ? "Courier New" : undefined } });
    slide.addText(runs, { x: X(n.x), y: Y(n.y), w: S(n.w), h: S(n.h), align: n.shape === "band" ? "left" : "center", valign: "middle" });
  }

  await pptx.writeFile({ fileName: outPath });
  return outPath;
}
