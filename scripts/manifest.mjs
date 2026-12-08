#!/usr/bin/env node
/**
 * Regenerate manifest.json from the committed tree. Run after committing catalog changes.
 *
 * contentsSha = sha256 of `git ls-tree -r HEAD -- nodes.json skills.json workflows.json skills/`.
 * manifest.json is deliberately excluded from the tree: it cannot hash itself.
 *
 * Usage: node scripts/manifest.mjs   (run from the repo root, after committing)
 */
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const hash = createHash('sha256');
const tree = execFileSync('git', ['ls-tree', '-r', 'HEAD', '--', 'nodes.json', 'skills.json', 'workflows.json', 'skills/'], { encoding: 'utf8' });
hash.update(tree);
const contentsSha = hash.digest('hex');

const manifest = {
  version: 1,
  generatedAt: new Date().toISOString(),
  contentsSha,
};
writeFileSync(new URL('../manifest.json', import.meta.url), JSON.stringify(manifest, null, 2) + '\n');
console.log(`manifest.json: contentsSha=${contentsSha}`);
