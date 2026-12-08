# Contributing to orc-community

Thanks for your interest in contributing! Community plugins here are **public, pre-validated, untrusted content** — every entry is review-gated and the app warns users at adoption time. Keep that in mind as you add one.

## One PR per plugin

Each pull request adds one plugin: one node, one skill, or one workflow. A PR touching several plugins must be split.

## Id rules

- `^[\w-]+$` (letters, digits, `_` and `-`) — same regex the app enforces.
- Unique within this repo. A duplicate id is rejected by CI.
- Never collides with a built-in id in the app (nodes, skills, workflows — all three catalogs). A collision is rejected by CI, never converted or renamed.

## Catalog formats

The app validates with the same schemas it uses for its built-ins (the CI runs the app's own loader). The short version:

- **Nodes** (`nodes.json`): same shape as the app's built-in node catalog — `id`, `name`, `type` (a node type the app knows), `icon`, `color`, `description`, `config`, `skillIds`. Subworkflow nodes are rejected (their `workflowId` is project-local and unresolvable).
- **Skills** (`skills.json`): one entry per skill with `instructionsFile` pointing at `skills/<file>`. The `.md` body is the skill's instructions, byte-for-byte — **plain Markdown only; no `---` frontmatter**. Any leading `---` is rejected. `.md` files must match `^[a-z0-9-]+\.md$`.
- **Workflows** (`workflows.json`): `id`, `name`, `description`, `nodes`, `edges`. Each `nodes[].templateId` must resolve — either to another entry in `nodes.json` in this repo or to a **built-in** node id in the app. Merged nodes of type `subworkflow` (whether drawn from a community node template or built-in) are rejected.

## manifest.json

`manifest.json` is **generated** — do not hand-edit it. Any PR that changes `nodes.json`, `skills.json`, `workflows.json` or anything under `skills/` must:

1. `git add` your changes and commit (the tree hash is computed from `HEAD`);
2. `node scripts/manifest.mjs` — rewrites `manifest.json` from the committed tree;
3. commit the regenerated `manifest.json` in the same PR.

CI re-computes the hash and fails on mismatch.

## Validation

CI (`.github/workflows/validate.yml`) loads all three catalogs with the app's own loader and fails on: duplicate ids (within a catalog and against built-ins), subworkflow nodes/workflows, missing skill markdown, `---` frontmatter, unknown `templateId` references, unknown skill references, or an invalid/stale manifest. A broken entry must never reach the listing — if it looks valid but is rejected, the app is the source of truth, not this document.

## Reviewing

Every entry is untrusted, user-authored content. Reviewers and users read and adopt at their own risk — the app shows a provenance badge and warns at adoption time. If you are not willing to run the entry yourself, do not add it.
