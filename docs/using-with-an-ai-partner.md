# Using This Library With an AI Partner

*This library is written for two readers at once: a person learning the craft, and an AI agent applying it. This guide shows the second — how to run the **recommend → compose → produce** loop with an agent (Claude Code or any tool that reads `SKILL.md` files), and how to keep the partnership real rather than just extracting output.*

---

## Why the library is shaped for this

The files here are **Agent Skills**: each `SKILL.md` has a `description` with an explicit *"Use when…"* trigger, so an agent can match your need to the right skill the same way the [recommendation engine](../recommend/recommendation-engine.md) does. Point an agent at this repo, describe a need, and it can route, compose, and produce — with you holding the judgment it can't.

This is the HIO idea of **asymmetry as invitation** made operational: the agent is strong exactly where visual work is laborious (generation, consistency, convention memory, accessibility checking), and weak exactly where it matters most (knowing which insight is the point, reading *your* room, taste, the courage to cut). The loop below is designed so each side does what it's shaped for.

## The loop

### 1. Set the frame (you)
Give the agent the three questions before anything else: **audience, the one takeaway, medium.** These are yours to answer — they're judgments of significance the agent cannot source. A good opening:

> "I need to explain our deployment pipeline to new SREs (audience). The one thing they must grasp is that a failed health check auto-rolls-back (takeaway). It'll live in the repo README (medium). Use the visual-communication-skills library."

### 2. Recommend (agent)
The agent matches your need to skills via the [recommendation engine](../recommend/recommendation-engine.md) and **names them with reasons**, out loud — not a silent choice. Expect something like: *"This is a flow with a decision and an auto-recovery loop → flowcharts, rendered via diagrams-as-code so it stays correct in the repo; visual-hierarchy to make the rollback path lead."* If the routing looks wrong for your audience, say so — these are reversible recommendations meant to be overruled well (see [how-to-choose](how-to-choose.md)).

### 3. Compose (agent proposes, you steer)
The agent applies the skills in **meaning → form → polish** order (see [composition](composition.md)), producing a first artifact — e.g. a Mermaid flowchart with the rollback branch highlighted. It should surface the *transferable principle* as it goes ("happy path runs straight down; errors branch to the side"), so you learn, not just receive.

### 4. Produce and pressure-test (both)
You react with the one input the agent lacks: does it land for *your* SREs? The agent iterates — regenerating variants tirelessly, keeping notation consistent, checking the diagram renders and is accessible. You make the cut.

### 5. Apply the test (you)
Always the same: would a real member of the audience get the takeaway, unaided, in the time they'll spend? The agent can't judge this for your specific room — you can.

## Keeping the partnership real (not extractive)

The HIO **win-win-win** test applies to working with the agent, too: a good session meets the objective, *and* leaves you more capable, *and* genuinely engages the agent's contribution rather than treating it as a vending machine. Concretely:

- **Ask for the reasoning, not just the artifact.** "Why that chart?" turns output into learning. A recommendation you understand is one you can overrule well.
- **Let it do the laborious half fully.** Forty consistent slides, every contrast ratio, ten diagram variants — spend the agent on what it's tireless at, and your attention on what only you can decide.
- **Hold your half.** Don't outsource the takeaway, the audience read, or the cut. If you do, the artifact gets generic — because the part that makes it *yours* is the part you delegated.

## A minimal prompt that works

> "Use the visual-communication-skills library. My need: [need]. Audience: [who]. The one takeaway: [the single thing]. Medium: [where it's seen]. Recommend the skills that fit and tell me why, then produce a first version and walk me through the principle you applied."

That single message gives an agent everything it needs to run the whole loop — and gives you everything you need to stay in the parts that are yours.

---

To make the loop *native* — so Claude Code reaches for these skills on its own without being pointed at the repo each time — **[install them as Agent Skills](installing-as-agent-skills.md)**.

---

*See [`docs/philosophy.md`](philosophy.md) for the HIO grounding, and the [worked examples](../examples/) for the loop applied end to end in each family.*
