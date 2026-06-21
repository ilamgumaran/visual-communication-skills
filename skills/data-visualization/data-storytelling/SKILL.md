---
name: data-storytelling
description: >
  Turn data into a decision by leading with the insight, giving it context,
  and pointing to an action — not just displaying numbers. Use whenever data
  must persuade or inform a choice, in a report, slide, or dashboard summary.
family: data-visualization
status: authored
---

# Data Storytelling

> **In one line:** data doesn't speak for itself — you find the one thing it says, and you say it.

## When this fits

- Numbers need to drive a decision or change a mind.
- A report or slide is "here are the stats" with no point.
- You have an analysis and now must communicate *why it matters*.

## When it doesn't (reach for these instead)

- Pure exploration for yourself → just chart freely; storytelling is for an audience.
- Operational monitoring of many metrics → [dashboard-design](../dashboard-design/).

## The partnership note

| The human brings | An AI partner brings |
|---|---|
| Which insight matters to *this* audience, the stakes, the judgment to cut | Scanning the data for candidate insights, drafting the narrative, generating the supporting chart, checking the claim is honest |

## The craft

### Principles
1. **One insight per story.** If you have five findings, you have five stories (or one with a clear lead). A presentation that dumps all five lands none.
2. **Lead with the "so what," not the method.** Audiences want the conclusion first; the methodology is evidence available on request, not the opener.
3. **Context makes a number mean something.** "$2M" is nothing alone. "$2M — up 40% YoY and our best quarter ever" is a story. Always anchor: vs. last period, vs. target, vs. peers, vs. expectation.
4. **Narrative arc, even for data:** setup (what was true) → tension (what changed / what's at stake) → resolution (what it means / what to do). Borrow from [narrative-structure](../../presentations/narrative-structure/).
5. **Be honest or be ignored.** No truncated axes, no cherry-picked windows, no correlation dressed as causation. The first time an audience catches a misleading chart, every future one is suspect.
6. **End on the action.** A data story that doesn't imply a decision or next step is trivia. Name the "therefore."

### Process
1. **Find the one insight.** Ask: what would change someone's mind or decision here?
2. **Anchor it** with the comparison that gives it meaning.
3. **Shape the arc:** what was expected → what the data shows → why it matters → what to do.
4. **Choose the chart that proves it** ([choosing-a-chart](../choosing-a-chart/)); strip everything not serving the insight.
5. **Write the headline as the takeaway.** The chart's title is the conclusion, not the topic ("Q3 sales up 40%" not "Quarterly Sales").
6. **State the action.** Close with the decision the data supports.

### Recipes
- **Headline-as-takeaway:** every data slide's title is a full sentence stating the finding. If you can't, you don't have a story yet.
- **The single-comparison rule:** pick the *one* comparison that makes the number matter; resist showing all of them.
- **Annotate the chart:** put the insight *on* the chart — an arrow, a callout, a highlighted point — so the eye lands on the point without hunting.
- **Big-number move:** when one stat is the whole story, show it huge with one line of context — no chart needed.

### Common mistakes
- **Data dump:** every chart you made, no narrative. Fix: cut to the one insight; the rest is appendix.
- **Topic titles, not takeaway titles:** Fix: rewrite titles as conclusions.
- **Burying the lead in methodology:** Fix: conclusion first.
- **No action:** Fix: end with "therefore we should…".
- **Dishonest framing:** Fix: zero baselines, full windows, no causal overclaiming.

## Compose with

- **[choosing-a-chart](../choosing-a-chart/)** — the chart proves the insight; pick it after you know the insight.
- **[narrative-structure](../../presentations/narrative-structure/)** — the arc scales from one chart to a whole deck.
- **[slide-design](../../presentations/slide-design/)** + **[accessibility](../../foundations/accessibility/)** — the takeaway title doubles as accessible alt text.

## The test

Remove the charts and tell the story in two sentences. If those sentences carry a clear, honest insight and an action, the charts will land. If you can't say it in two sentences, the story isn't found yet — go back to step 1.
