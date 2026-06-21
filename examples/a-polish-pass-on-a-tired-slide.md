# Worked Example — A Polish Pass on a Tired Slide

**The need (in the maker's words):** *"My manager said this slide 'looks amateur' but couldn't say why. The content is right. I don't know what to change."*

This is the most common visual need there is, and it's almost always a **foundations** problem, not a content one. Here's the diagnostic order — the same one the [recommendation engine](../recommend/recommendation-engine.md) uses for *"something looks off and I don't know why."*

---

## The starting slide (what's wrong)

> **Slide title:** "Q3 Results"
> A centered title in one font. Three bullet points in a second font. A revenue number in a third. Five brand colors. A bar chart with a drop-shadow and a rainbow of bars. Everything roughly the same size. Text drifting near the edges. Two logos.

Nothing here is *factually* wrong. It just reads as amateur. Why? Walk the five foundations in order of how often each is the culprit.

## Step 1 — The three questions

1. **Audience:** the leadership team in a review. They skim.
2. **The one takeaway:** *"Q3 revenue grew 40% — our best quarter."*
3. **Medium:** projected in a room.

Notice: the slide's *title* ("Q3 Results") isn't the takeaway. That's the first fix, and it's a [slide-design](../skills/presentations/slide-design/) point — but everything below is pure foundations.

## Step 2 — The diagnostic order (the recommendation engine's "looks off" path)

### 1. [visual-hierarchy](../skills/foundations/visual-hierarchy/) — nothing leads (the usual #1 culprit)
Everything is the same size, so the eye has nowhere to land. **Fix:** decide the 1-2-3. Primary = the 40% growth number (make it the largest thing on the slide). Secondary = the chart. Tertiary = supporting bullets, logo, footer. Run the squint test: only the 40% should still pop.

### 2. [layout-and-grids](../skills/foundations/layout-and-grids/) — misalignment reads as careless
The title is centered, bullets are left-aligned, the chart floats, text crowds the edges. **Fix:** put everything on one grid, left-aligned; consistent margins; one spacing scale (8/16/24). Alignment alone removes most of the "amateur" signal.

### 3. [typography](../skills/foundations/typography/) — font soup
Three fonts, ad-hoc sizes. **Fix:** one font, a small scale (e.g. 40/24/18). Hierarchy comes from *size and weight*, not from switching fonts. Body ≥24pt since it's projected.

### 4. [color-and-contrast](../skills/foundations/color-and-contrast/) — carnival palette
Five brand colors and a rainbow chart mean nothing leads. **Fix:** 60-30-10 — neutral base, one brand color, one accent reserved for the 40% number. Mute every bar in the chart except the one that makes the point (highlight-one).

### 5. [accessibility](../skills/foundations/accessibility/) — the final gate
Check the now-simplified slide: does the text pass 4.5:1 contrast? Does the chart still make its point in grayscale (i.e. not relying on color alone)? Add a direct label to the highlighted bar. **Fix any failures before shipping.**

## Step 3 — The result

Same content, transformed:

> **Headline (largest):** "Q3 revenue grew 40% — our best quarter." One font, three sizes. Left-aligned to a grid with generous margins. Neutral palette with a single accent on the **40%** and on the one chart bar that matters; every other bar muted gray. Contrast checked. One logo, small, in the corner.

Nothing about the *facts* changed. The slide now reads as professional because the foundations are doing their job: one thing leads, everything aligns, the type is quiet, the color is meaningful, and no one is excluded.

> **Partnership note:** the human knew the 40% was the point and made the taste calls. The AI partner ran the systematic passes — proposing the type scale, enforcing grid alignment, computing the contrast ratios, and catching that the chart failed grayscale. The human decides *what matters*; the partner makes the polish *consistent and correct*. That's the whole [Polish Pass bundle](../recommend/recommendation-engine.md) in motion.

## Step 4 — The test

Show the before and after for 3 seconds each and ask: "What did you see first, and what was the point?" The "before" produces shrugs; the "after" produces *"40% growth."* That gap — not anyone's opinion about taste — is the proof the polish pass worked. The order matters: hierarchy and layout fix the most, soonest; color and accessibility finish. Apply them in that sequence and "looks amateur" becomes "looks intentional" without touching the content.
