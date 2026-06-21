---
name: dashboard-design
description: >
  Design dashboards that let people monitor many metrics at a glance and drill
  into what matters. Use when building operational/analytical dashboards,
  status boards, or any recurring multi-metric view. Different rules than a
  single persuasive chart.
family: data-visualization
status: authored
---

# Dashboard Design

> **In one line:** a dashboard answers "is everything OK, and if not, where?" in five seconds — it's a glance, not a report.

## When this fits

- An ongoing view of many metrics: ops dashboards, KPI boards, health pages.
- Something people return to repeatedly to monitor state.
- Status/NOC displays meant to be read across a room.

## When it doesn't (reach for these instead)

- A one-time argument from data → [data-storytelling](../data-storytelling/) (a dashboard is not a narrative).
- A single chart making a point → [choosing-a-chart](../choosing-a-chart/).

## The partnership note

| The human brings | An AI partner brings |
|---|---|
| Which metrics actually drive decisions; the thresholds that mean "act" | Consistent layout, sensible defaults per metric, alert-state logic, ruthless removal of vanity metrics |

## The craft

### Principles
1. **Purpose dictates type.** *Operational* (real-time, "act now", few metrics, alerting), *analytical* (explore, compare, slice), or *strategic/executive* (KPIs vs. targets, periodic). Don't blend — each wants a different design.
2. **Most important, top-left.** Eyes start there (in LTR cultures). Put the headline metric where the eye lands; demote supporting detail down and right (see [visual-hierarchy](../../foundations/visual-hierarchy/)).
3. **Glanceability over completeness.** A dashboard answers a question in seconds. If it requires study, it's a report. Cut metrics that don't drive a decision — vanity metrics are clutter.
4. **Context on every number.** A bare value is useless. Show vs. target, vs. previous period, and trend (a sparkline). Status needs a reference to be a status.
5. **Encode status redundantly.** Color signals (red/amber/green) must pair with an icon, label, or position — never color alone (see [accessibility](../../foundations/accessibility/)).
6. **Consistency is usability.** Same metric type → same chart, same scale, same color meaning everywhere. Inconsistency forces re-learning on every glance.

### Process
1. Define the dashboard's question and type (operational/analytical/strategic).
2. List candidate metrics; cut any that don't change a decision.
3. Rank the survivors; place the top one top-left.
4. Give each a reference (target/prior/trend) and a status encoding.
5. Group related metrics; align to a grid ([layout-and-grids](../../foundations/layout-and-grids/)).
6. Set thresholds for alert states; verify color-independence.
7. Test the five-second glance with someone unfamiliar.

### Recipes
- **KPI tile:** big number + tiny label + sparkline + delta vs. target/prior, color-and-icon coded. The workhorse unit of dashboards.
- **Inverted pyramid:** top row = the few headline KPIs; middle = supporting charts; bottom = detail/drill-downs.
- **Threshold bands:** put target/acceptable ranges *on* the chart (shaded band) so "good vs. bad" is visible without interpretation.
- **Small multiples:** to compare the same metric across many segments, repeat one small chart in a grid — easier than one crowded chart.

### Common mistakes
- **Everything-on-one-screen:** 30 widgets, no priority. Fix: cut to decision-driving metrics; layer detail behind drill-downs.
- **Numbers without context:** Fix: every metric gets a reference and trend.
- **Inconsistent scales/colors:** Fix: standardize encoding across the board.
- **Color-only status:** Fix: icon + label too.
- **Gauges and donuts everywhere:** they waste space and read poorly. Fix: KPI tiles + bars/lines.
- **No "what do I do":** a dashboard that shows red but not what to check. Fix: design drill-paths from alert to cause.

## Compose with

- **[choosing-a-chart](../choosing-a-chart/)** — each tile is a chart-choice decision.
- **[layout-and-grids](../../foundations/layout-and-grids/)** + **[visual-hierarchy](../../foundations/visual-hierarchy/)** — placement is most of dashboard quality.
- **[accessibility](../../foundations/accessibility/)** — status must not depend on color.

## The test

Show it to someone unfamiliar for five seconds, then hide it and ask: "Is anything wrong, and where would you look first?" If they can answer, it's a dashboard. If they need to study it, it's a report wearing a dashboard's clothes.
