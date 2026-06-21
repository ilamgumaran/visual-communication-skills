---
name: choosing-a-chart
description: >
  Pick the right chart by identifying the relationship in your data
  (comparison, trend, distribution, correlation, part-to-whole). Use when you
  have numbers and aren't sure how to show them, or when a chart isn't landing
  and the type may be wrong.
family: data-visualization
status: authored
---

# Choosing a Chart

> **In one line:** the relationship in the data picks the chart — comparison, change, distribution, correlation, or part-to-whole.

## When this fits

- You have data and need to choose how to show it.
- A chart feels wrong or unconvincing and you suspect the type.
- You're about to reach for a pie chart (pause — usually there's a better option).

## When it doesn't (reach for these instead)

- The point is a *single number* → don't chart it; show the big number + one line of context ([data-storytelling](../data-storytelling/)).
- It's structure, not quantity → [choosing-a-diagram](../../diagramming/choosing-a-diagram/).

## The partnership note

| The human brings | An AI partner brings |
|---|---|
| Which insight in the data actually matters | Identifying the data relationship, proposing the fitting chart, generating it, and flagging misleading encodings |

## The craft

### Principles
1. **Identify the relationship first.** Five cover almost everything: **comparison, trend (over time), distribution, correlation, part-to-whole.** Name it and the chart follows.
2. **Simplest chart that reveals the insight wins.** Bars and lines do 80% of real work. Exotic charts cost the reader a translation step.
3. **Encode quantity with position and length** (most accurately perceived), not area, angle, or color intensity (read poorly). This is why bars beat pies and bubble sizes mislead.
4. **Sort to reveal.** Order bars by value, not alphabetically, unless the category order is meaningful (e.g. time, age bands).
5. **Reduce ink, keep signal.** Remove chartjunk: heavy gridlines, 3D, redundant legends, decorative fills. Every pixel should carry information.

### Process — the router
| The relationship | Use | Notes |
|---|---|---|
| **Trend over time** | Line chart | Area only for cumulative/stacked totals |
| **Comparison across categories** | Bar chart (horizontal if labels are long) | Sort by value |
| **Part-to-whole** | Stacked bar or treemap | Pie only for 2–3 slices, rarely |
| **Distribution** of one variable | Histogram / box / violin | Shows spread and outliers |
| **Correlation** between two variables | Scatter plot | Add trend line if relationship is the point |
| **Ranking** | Sorted horizontal bar | Cleaner than vertical for many items |
| **Composition over time** | Stacked area / 100% stacked bar | Watch readability of middle bands |
| **Geographic** | Map (choropleth) | Only if location is the variable |
| **A single key number** | Big number + context | Not a chart |

### Recipes
- **Bar-over-pie:** comparing 5 categories? Use a sorted bar chart. Pies make people compare angles — they can't.
- **Highlight-one:** mute every series to gray, color only the one you're talking about (see [color-and-contrast](../../foundations/color-and-contrast/)).
- **Start bars at zero.** Always. Truncating a bar axis exaggerates differences and destroys trust. (Line charts of an index may start elsewhere, but label it.)
- **Direct-label lines** instead of a legend the reader must cross-reference.

### Common mistakes
- **Pie with many slices:** unreadable. Fix: sorted bar.
- **Dual y-axes:** invites false correlation and confusion. Fix: two charts, or index both to 100.
- **Truncated bar axis:** misleading. Fix: zero baseline.
- **Rainbow categorical color implying order:** Fix: color-blind-safe categorical palette; sequential only for ordered data.
- **Chartjunk / 3D:** Fix: strip to data-ink.
- **Too many series on one line chart (spaghetti):** Fix: small multiples or highlight-one.

## Compose with

- **[data-storytelling](../data-storytelling/)** — find the insight first; the chart serves it.
- **[color-and-contrast](../../foundations/color-and-contrast/)** + **[accessibility](../../foundations/accessibility/)** — palette by data type; never color-only.
- **[dashboard-design](../dashboard-design/)** — when it's many charts monitored together.

## The test

Show the chart and ask "what's the takeaway?" If a stranger states it correctly in one sentence within a few seconds, the chart type is right. If they study it and guess, change the form.
