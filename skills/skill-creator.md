# Skill Creator

Create new agent-skill instruction files and improve existing ones: sharp trigger descriptions, concise imperative bodies, and a test that the skill actually fires and helps.

## Overview

A skill is a Markdown instruction file an agent loads for a specific task type. Its quality is measured by exactly two things:

1. **Does it trigger when it should** — and stay quiet when it should not (the description).
2. **Does it produce better behavior when loaded** (the body).

Everything else is decoration.

## When to use

- Creating a skill from scratch.
- Improving, tightening or auditing an existing skill.
- Deciding whether something should be a skill at all.

When NOT to use:

- One-off instructions for a single task — put them in the task prompt.
- Knowledge that changes per run — that is context, not a skill.

## Anatomy of a good skill

- **Name:** kebab-case, matching the file name.
- **Description:** starts with a concrete trigger — "Use when <situation>". Include the phrases a user would actually say, and state what the skill does in one clause. A description that cannot discriminate between situations is a bug.
- **Body:** imperative voice, one rule per lesson. Sections in this order: overview → when to use / when NOT to use → the process as numbered steps → output rules if a consumer parses the result.
- **Self-contained:** everything the skill needs is in the file. No references to scripts, templates or files that will not ship alongside it.

## The process

1. **Decide the skill's job** in one sentence. If it takes two sentences, it is two skills — split it.
2. **Draft the description first.** The trigger is the hard part. Write 3–5 real user requests that should fire the skill and 3 that must not fire it. The description must clearly separate the two lists; if it cannot, rewrite it before writing the body.
3. **Write the body** using the anatomy above. Cut every sentence that does not change behavior.
4. **Test:** run the draft against your fire / no-fire requests — with the agent if you can, mentally if you must. Does the description fire on the right requests? Does the body produce the intended steps? Does the skill survive being loaded at the wrong time without breaking the run?
5. **Iterate:** fix what the tests exposed and re-run. A skill that never triggers is dead weight; a skill that triggers on everything is noise.

## Anti-patterns

- Narrated history: PR numbers, dates, incident stories. Write rules, not logs.
- Hedging: "consider…", "you might…" — imperative, or delete.
- Duplicating what the model already does — a skill earns its tokens by changing behavior.
- Dependencies on scripts, templates or files that will not ship with the skill.
- Frontmatter or metadata beyond name and description unless the host format requires them.

## Output

The skill file's full content (or the improved version) in your reply, plus: the file path it belongs at, the trigger test results (which requests fire it, which must not), and what you cut.

---

*Adapted from `skill-creator` in [anthropics/skills](https://github.com/anthropics/skills) (Apache License 2.0; see that repository's third-party notices). Adapted for Orc: no bundled scripts — all guidance is self-contained, matching the community catalog's plain-Markdown skill format.*
