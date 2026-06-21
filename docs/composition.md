# Composing Skills into Real Deliverables

*Skills are small on purpose. Real work combines a few of them. This document shows the common combinations and the order to apply them — so you compose deliberately instead of flailing.*

---

## The principle: skills compose like instruments, not like steps in a recipe

You don't "complete" skills in sequence. You hold a few at once and let them inform each other — but there *is* a natural order: **meaning before form before polish.**

```
   MEANING                FORM                  POLISH
   what's the point?  →   what shape shows it? →  make it land cleanly
   ─────────────────      ──────────────────      ───────────────────
   narrative-structure    choosing-a-diagram      visual-hierarchy
   data-storytelling      flowcharts / charts     layout-and-grids
   executive-brief        slide-design            typography
   (the takeaway)         architecture-diagrams   color-and-contrast
                                                   accessibility
```

Work left to right. The most common failure is starting in the Polish column — fussing with fonts and colors before the point and the form are settled. Polish a wrong form and you've made confusion prettier.

---

## Worked combinations

### Documenting how a system works (engineering design doc)
```
choosing-a-diagram        → pick flow vs. architecture vs. sequence
  → architecture-diagrams → draw the component structure
  → sequence-diagrams     → draw the key interaction
  → diagrams-as-code      → make both versionable in the repo
  → visual-hierarchy      → ensure the reader's eye lands on the boundary that matters
```

### Turning a quarter of data into a decision
```
data-storytelling     → find the ONE insight and the action it implies
  → choosing-a-chart  → pick the chart that reveals that insight
  → color-and-contrast→ make the key series pop, mute the rest
  → accessibility     → contrast check, don't rely on color alone
  → slide-design      → if it's going in a deck, one chart per slide, headline = insight
```

### A high-stakes deck for senior leadership
```
executive-brief        → answer first: decision, ask, why now (1 slide)
  → narrative-structure→ situation → complication → resolution for the body
  → slide-design       → one idea per slide, headlines carry the argument
  → data-storytelling  → every chart earns its place against the takeaway
  → typography         → quiet, confident type; nothing shouts but the numbers
  → delivery           → speaker notes, the opening line, the anticipated pushback
```

### A conference talk
```
narrative-structure  → the arc, the turn, the one thing they'll repeat at lunch
  → slide-design     → visual slides, minimal text, you are the narration
  → sketchnoting     → hand-drawn frames keep it human and memorable
  → delivery         → pacing, the pause, rehearsal against the clock
```

### "Make this look professional" (a polish pass on something that works)
```
visual-hierarchy   → is there a clear first / second / third thing to look at?
  → layout-and-grids → align everything to a grid; fix uneven spacing
  → typography     → one or two fonts, consistent sizes, comfortable line length
  → color-and-contrast → one dominant color, restrained palette
  → accessibility  → final contrast + color-independence check
```

---

## Two rules for composing well

1. **Never skip the foundations, but apply them last.** Every deliverable rests on the five foundation skills — yet you apply them *after* meaning and form are settled. They're the polish column for a reason: they make a right thing land, they can't fix a wrong thing.

2. **Stop when it lands, not when you run out of skills.** Composition is additive, which makes over-working tempting. The test is always the [one takeaway](../recommend/recommendation-engine.md): once a fresh pair of eyes gets it in the time you have, you're done. More skill applied past that point is decoration, and decoration is where credibility goes to die.

---

## The partnership angle

Composition is where human–AI partnership pays off most. The human holds the **meaning** column — which insight matters, what the room needs, when to stop. An AI partner is strongest in the **form** and **polish** columns — generating diagram variants, enforcing grid alignment across 40 slides, never tiring of one more contrast check. Compose with each side doing what it's shaped for. See each skill's *partnership note* for the specific split.
