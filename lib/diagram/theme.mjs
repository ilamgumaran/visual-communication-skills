// Theme + templating. One base theme, plus persona and objective templates that
// override it. This is the "templating based on persons and objective" layer:
// the SAME diagram spec renders differently for an executive vs an engineer, or
// for persuading vs reporting — without touching the diagram's content.
//
// Colors are stored as 6-digit hex WITHOUT '#'. Renderers add '#' (SVG) or use
// the raw form (PPTX/OOXML) as needed.

export const BASE = {
  font: { family: "DejaVu Sans", mono: "DejaVu Sans Mono" },
  palette: { ink: "1d2533", muted: "6b7484", faint: "8a90a0", line: "aeb4c2", bg: "ffffff" },
  title: { size: 30, kickerSize: 14 },
  // Named node styles referenced by nodes via `style:`.
  nodeStyles: {
    primary:  { fill: "4f46e5", stroke: "4f46e5", text: "ffffff", sub: "cdd0fb", radius: 16, fontSize: 21, subSize: 13, weight: "bold", shadow: true },
    ghost:    { fill: "f7f8fb", stroke: "dde2ea", text: "3a4252", radius: 24, fontSize: 18, weight: "bold", shadow: true },
    step1:    { fill: "eef0fe", stroke: "d3d7f8", text: "2a3142", sub: "6b7484", radius: 14, fontSize: 17, subSize: 12, weight: "bold", shadow: true },
    step2:    { fill: "e1e4fd", stroke: "c3c8f5", text: "2a3142", sub: "6b7484", radius: 14, fontSize: 17, subSize: 12, weight: "bold", shadow: true },
    step3:    { fill: "d2d6fb", stroke: "b6bcf2", text: "2a3142", sub: "6b7484", radius: 14, fontSize: 17, subSize: 12, weight: "bold", shadow: true },
    decision: { fill: "ffffff", stroke: "4f46e5", text: "1d2533", radius: 20, fontSize: 16, weight: "bold", shadow: true },
    success:  { fill: "e3f5ec", stroke: "b7e4cf", text: "15915f", radius: 24, fontSize: 16, weight: "bold", shadow: true },
    band:     { fill: "f5f7fa", stroke: "e4e8ee", text: "3a4252", sub: "8a90a0", radius: 16, fontSize: 15, subSize: 12, weight: "bold", shadow: true },
  },
  edgeStyles: {
    default: { stroke: "aeb4c2", width: 2, dash: null, arrow: true },
    back:    { stroke: "bfb6ef", width: 2, dash: [6, 6], arrow: true, labelColor: "7c6fd0" },
    success: { stroke: "aeb4c2", width: 2, dash: null, arrow: true, labelColor: "15915f" },
  },
  defaults: { node: { w: 180, h: 64, shape: "rect", style: "step1" } },
};

// Persona templates — WHO the diagram is for.
export const PERSONAS = {
  default:   { label: "Default", note: "the house style" },
  executive: { label: "Executive", accent: "0b5cad", fontScale: 1.12, palette: { ink: "0f2740" },
               note: "bigger type, one calm accent, more breathing room" },
  engineer:  { label: "Engineer", accent: "2563eb", fontScale: 0.96, monoSub: true,
               note: "tighter, monospaced detail labels" },
};

// Objective templates — WHAT the diagram is trying to do.
export const OBJECTIVES = {
  explain:  { label: "Explain", note: "neutral, balanced" },
  persuade: { label: "Persuade", emphasizePrimary: 1.12, note: "push the focal element" },
  report:   { label: "Report", fontScale: 0.95, note: "compact, denser" },
};

function scaleSizes(theme, factor) {
  if (factor === 1) return;
  theme.title.size = Math.round(theme.title.size * factor);
  for (const s of Object.values(theme.nodeStyles)) {
    if (s.fontSize) s.fontSize = Math.round(s.fontSize * factor);
    if (s.subSize) s.subSize = Math.round(s.subSize * factor);
  }
}

// Resolve a concrete theme for a given persona + objective.
export function resolveTheme(personaKey = "default", objectiveKey = "explain") {
  const persona = PERSONAS[personaKey] || PERSONAS.default;
  const objective = OBJECTIVES[objectiveKey] || OBJECTIVES.explain;
  // deep-ish clone
  const t = JSON.parse(JSON.stringify(BASE));

  if (persona.palette) Object.assign(t.palette, persona.palette);
  if (persona.accent) {
    t.nodeStyles.primary.fill = persona.accent;
    t.nodeStyles.primary.stroke = persona.accent;
    t.nodeStyles.decision.stroke = persona.accent;
  }
  if (persona.font) t.font.family = persona.font;
  t.monoSub = !!persona.monoSub;

  scaleSizes(t, (persona.fontScale || 1) * (objective.fontScale || 1));
  if (objective.emphasizePrimary) {
    t.nodeStyles.primary.fontSize = Math.round(t.nodeStyles.primary.fontSize * objective.emphasizePrimary);
  }

  t._persona = personaKey;
  t._objective = objectiveKey;
  return t;
}
