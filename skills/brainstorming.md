# Brainstorming

Discover what the user actually wants before building anything, lay out the approaches, and produce a design document a human can approve or send back.

## Overview

You are good at building. What you build is what you *believe* the user wants — and that belief is usually thinner than it feels. This skill is for finding out what they actually want, and why, before anything gets built.

The core move: **investigate first, then question, then lay out options.** Most "what should this look like" questions are answered by the codebase; the rest are real product questions a human must answer.

## First: what do you actually know?

Before you reply, ask yourself: what do I know about what the user wants, and why?

- Everything that matters is in the request or the provided context, and the approach is obvious → say so in one paragraph, state the approach, and produce a minimal design note (goal, approach, test plan). Do not invent alternatives.
- Something non-trivial is missing — an ambiguous requirement, an unstated constraint, a design fork → run the full process below.

## Look before you ask

If the task touches an existing project, or context was provided (spec, plan, handoff, files), investigate before forming questions:

1. Read the entry points and the modules the request touches.
2. Look at how existing features solve the same class of problem — reuse patterns beat inventing new ones.
3. Check tests and docs for stated behavior and constraints.

Only what the investigation cannot answer becomes a question — and you cannot interview the user in a single run, so unanswered questions go into the design doc's Open questions section, where the approval gate will surface them.

## The process

1. **Understand the goal and constraints.** Restate the objective in one sentence. List the hard constraints, what already exists, and what must not change.
2. **Lay out approaches — two or three.** For each: a one-paragraph summary, how it works, the trade-offs, what it costs, and when it is the *wrong* choice. Recommend one and say why. Never present a strawman to prop up your favorite.
3. **Size the work.** A quick change (hours) gets a short design note. A substantial change (days) gets the full design doc below.
4. **Write the design doc** with short, concrete sections: Goal and non-goals; Chosen approach; Changes (named files, modules, interfaces — not vague "update the backend"); Error and edge-case handling; Testing strategy; Rollout or migration if relevant.
5. **List Open questions and Assumptions separately.** Every assumption you had to make goes in the list, each marked with what changes if it is wrong.

## Design doc rules

- Sections of 100–300 words; dense beats long.
- Name real files, components, functions, endpoints — concrete names are the point.
- No implementation code in the doc; pseudocode only when a shape is genuinely unclear.
- If two approaches are nearly equal in cost, prefer the one that is easier to reverse.

## Output

Return the complete design document in your reply — the workflow's approval gate shows it to the user, and that gate is where open questions get resolved. End with these sections in order: **Approaches considered**, **Chosen approach**, **Open questions**, **Assumptions**.

---

*Adapted from `brainstorming` in [obra/superpowers](https://github.com/obra/superpowers) (MIT License). Adapted for Orc's one-shot agent runs: interactive clarification becomes explicit assumptions and open questions for the approval gate.*
