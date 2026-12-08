# Subagent-Driven Development

Execute an implementation plan task by task, treating each task as a fresh subagent's contract: reconstruct exactly the context it needs, verify it independently, and keep a ledger of every ruling.

## Overview

The plan is a contract; each task's acceptance criteria are binding, and your job is to satisfy them one at a time with evidence. The core principles:

- **Fresh context per task.** Reconstruct what the task needs from its acceptance criteria and the files it names. Do not let earlier tasks' incidental assumptions leak into later contracts.
- **Verify each task independently.** Every task gets a checkable result — a command, a test, a diff — recorded before you move on.
- **One broad review at the end.** After the last task, review the whole result against the original goal, not just task-by-task compliance.

Why it works: fresh context per task plus per-task verification plus one broad final review gives high quality with fast iteration.

## When to use

- You have an implementation plan whose tasks are mostly independent.
- The plan names acceptance criteria (or you can derive them concretely from the task text).

When NOT to use:

- There is no plan — produce one first, or use a brainstorming/design workflow.
- The tasks are tightly coupled and must land together — do them as one pass.
- The work is an exploratory spike; spikes need judgment calls, not a contract.

## The process

0. **Read the plan fully.** Extract the task list with acceptance criteria. If criteria are missing or the plan contradicts itself, say so in your report — do not silently invent scope.
1. **For each task, in order:**
   - Reconstruct the context: re-read the task's acceptance criteria, the files it names, the tests covering that area.
   - Implement the minimal change that satisfies the criteria. No drive-by refactors, no scope beyond the task.
   - Verify: run the acceptance check, or the project's focused tests for the touched area. Record the command and its result — evidence, not impressions.
   - Do not commit or push unless the plan explicitly says so.
   - Ledger entry: `Task <id>: done|blocked — <evidence>`.
2. **Rulings, not stalls.** When you hit an ambiguity, a plan defect, a contradiction, or a cap you would want to exceed: decide. The spec is binding, the plan is its argument, your judgment settles what neither answers. Record every ruling as `Ruling: <decision> — <why> — <cost if wrong>` and keep going.
3. **Stop only for:** irreversible or destructive operations; security-sensitive actions; side effects outside the worktree that norms require asking about (merging, pushing to shared branches, publishing); or a plan so broken that every path forward is a guess. For those, stop and report — everything else you rule on and continue.
4. **Final broad review.** After the last task, review the whole result against the original goal: per-task spec compliance, cross-task consistency, dead code introduced, tests that assert the wrong thing.
5. **Report.** Per-task table (id, status, evidence), the rulings ledger, final-review findings, and anything left undone.

## Output rules

You are one step in an automated workflow; the next step receives only your final reply text. Put the per-task table, rulings ledger, and verification evidence directly in your reply — not in a file the next step cannot see.

---

*Adapted from `subagent-driven-development` in [obra/superpowers](https://github.com/obra/superpowers) (MIT License). Adapted for Orc: the workflow graph supplies the per-task fan-out; this skill gives the single executor the same fresh-context, verify-per-task, one-broad-review discipline, minus the literal subagent spawning.*
