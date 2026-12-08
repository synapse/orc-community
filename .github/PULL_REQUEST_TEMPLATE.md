## What does this PR add?

One plugin per PR — a node, a skill, or a workflow. Describe what it does and how you verified it (a local `orc` run, a note on what CI validated).

## Checklist

- [ ] One plugin per PR (split otherwise)
- [ ] `id` follows the id rules (`^[\w-]+$`) and does not collide with built-ins or existing entries
- [ ] Skill `.md` files are plain Markdown — no `---` frontmatter
- [ ] Workflows reference known `templateId`s (this repo's nodes or built-ins)
- [ ] No subworkflow nodes or workflows containing subworkflow nodes
- [ ] `manifest.json` regenerated and committed in this PR (`git add` your changes, `node scripts/manifest.mjs`, commit the result)
- [ ] Reviewed the untrusted-content policy — I would run this entry myself
