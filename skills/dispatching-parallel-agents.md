# Dispatching Parallel Agents

Split work that has no shared state into independent problem domains, give each domain exactly the context it needs, and let them proceed concurrently.

## Overview

Delegate to focused workers with isolated context. You construct exactly what each worker needs; workers never inherit each other's context or history. This keeps every domain focused and preserves your own context for coordination and merging.

Core principle: **one worker per independent problem domain; they work concurrently; the coordinator merges results.**

## When to use

Use this skill when:

- There are 2+ failures, tasks or questions that are independent of each other (different test files, different subsystems, unrelated bugs).
- Each problem can be fully understood without the context of the others.
- No shared state: no common files, no ordering dependency, no shared configuration.

When NOT to use:

- The failures are related — fixing one might fix the others; diagnose first.
- The domains share files, state or ordering — they are one domain in disguise.
- You need the whole-system picture to make progress on any single piece.

## The process

1. **Identify the problem domains.** List the distinct problems. Group by root-cause area, not by symptom — three stack traces from one bad merge are one domain.
2. **Test independence pairwise.** For each pair of domains ask: can A's change conflict with B's? Do they touch the same files or state? Does B assume A landed first? If any answer is yes, merge them into one domain.
3. **Write work packages.** One self-contained brief per domain (format below). A worker should need nothing else — never write "you'll see from the other task".
4. **Dispatch.** One worker per package, concurrently. In a workflow, wire the packages into a For-each fan-out or parallel nodes; in a single run, work the packages sequentially but keep the same isolation discipline — never carry one package's assumptions into another's.
5. **Merge.** Collect the reports, reconcile conflicts (packages that turned out to depend on each other), then verify the whole once at the end: run the project's checks over the combined result, not just each package in isolation.

## Work package rules

Each package must contain, in this order:

- **The problem** — stated without reference to other packages.
- **The boundary** — the files, modules or areas it may touch. Anything outside the boundary is reported as a finding, not fixed.
- **The success check** — the command or test that proves the package is done.
- **The report format** — what it must hand back: what was done, evidence, findings outside the boundary.

## Output

Return the dispatch plan (or the merged report): per package — domain, boundary, status, evidence, and any findings the coordinator must reconcile. If you split the work, end with a machine-readable list of the packages (a JSON array of strings works well with a For-each node).

---

*Adapted from `dispatching-parallel-agents` in [obra/superpowers](https://github.com/obra/superpowers) (MIT License).*
