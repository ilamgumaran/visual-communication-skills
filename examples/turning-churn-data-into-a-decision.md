# Worked Example — Turning Churn Data Into a Decision

**The need (in the maker's words):** *"I have all the churn numbers. I've shown leadership three dashboards. Nothing changes. They nod and move on."*

The diagnosis is in the complaint: dashboards *monitor*, they don't *persuade*. This need isn't a data problem — it's a **story** problem. Here's the path.

---

## Step 1 — The three questions

1. **Audience:** the leadership team. Senior, time-poor, decision-makers. They don't want to explore data; they want to know what to do.
2. **The one takeaway:** *"Churn is concentrated in month 2, driven by users who never completed onboarding — so we should fund onboarding, not discounts."* A finding **and an action**.
3. **Medium:** a few minutes in a leadership meeting, projected, possibly interrupted.

> **Partnership note:** the human found the real insight (month-2 + incomplete-onboarding) from lived knowledge of the product. An AI partner could *surface candidate* patterns in the data, but which one matters to *this* leadership team — and that it implies onboarding over discounts — is human judgment.

## Step 2 — Ask the recommendation engine

Need: *"I have data and need to show what it means,"* and the audience is senior. The engine routes:

- the number must drive a decision → **[data-storytelling](../skills/data-visualization/data-storytelling/)** (lead skill)
- pick the chart that proves it → **[choosing-a-chart](../skills/data-visualization/choosing-a-chart/)**
- senior, time-poor → **[executive-brief](../skills/presentations/executive-brief/)**
- underlying → **[color-and-contrast](../skills/foundations/color-and-contrast/)** + **[accessibility](../skills/foundations/accessibility/)**

## Step 3 — Compose the skills

### 3a. Story first ([data-storytelling](../skills/data-visualization/data-storytelling/))

The arc: *we assumed churn was about price → the data shows it's about month-2 onboarding drop-off → therefore fund onboarding.* The dashboard had all the numbers and none of this arc. **One insight, anchored, ending in an action.**

### 3b. The chart that proves it ([choosing-a-chart](../skills/data-visualization/choosing-a-chart/))

The relationship is *comparison across the user lifecycle* — when do people leave? A **line of retention by month**, with month 2 highlighted, beats the old multi-metric dashboard:

```
Retention by tenure (cohort)
100% ┤●
     │  ╲
     │   ●        ← the cliff: month 2
     │    ╲____
     │         ●─────●─────●
  0% ┼────┬────┬────┬────┬────
       M1   M2   M3   M4   M5
```

- **Highlight-one:** the month-2 drop is the *only* emphasized point; everything else is muted (a [color-and-contrast](../skills/foundations/color-and-contrast/) move).
- **Honest axes:** retention starts at 100%, no truncation — the cliff is real, not manufactured.
- The chart **title is the takeaway**, not the topic: *"Half of churn happens in month 2 — before onboarding completes."*

### 3c. Shape it for executives ([executive-brief](../skills/presentations/executive-brief/))

**Answer first (BLUF):** *"Recommendation: fund onboarding completion. Half of churn is a month-2 cliff among users who never finished setup — discounts won't fix a setup problem. Ask: 2 engineers for one quarter."* Detail (segment breakdowns, methodology) goes to **backup slides**, summoned only if asked — so a 60-second interruption still delivers the decision.

> **Partnership note:** the AI partner compressed the analysis into the answer-first structure, drafted the takeaway titles, and built the "likely questions → backup slide" map. The human owned the ask (2 engineers, one quarter) and the political read of the room.

## Step 4 — The test

Give only the first slide to someone outside the project, then stop. Ask: *"What's the recommendation, and what do they want?"* If they answer both — *fund onboarding; two engineers* — it's executive-ready. The old dashboard failed this test because it had no recommendation to extract.

**Outcome:** the data didn't change — the *framing* did. Three dashboards informed and died; one honest story with an action attached moves a decision. That's [data-storytelling](../skills/data-visualization/data-storytelling/)'s whole claim: data doesn't speak for itself; you find the one thing it says, and you say it.
