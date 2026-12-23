#!/usr/bin/env node
import { access, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const skillPath = path.join(root, 'skills/govstyle-my/SKILL.md');
const skill = await readFile(skillPath, 'utf8');
const failures = [];

function requireMatch(pattern, message) {
  if (!pattern.test(skill)) failures.push(message);
}

requireMatch(/^---\n/, 'SKILL.md must start with YAML frontmatter.');
requireMatch(/^name:\s*govstyle-my$/m, 'Frontmatter name must be govstyle-my.');
requireMatch(/^description:\s*.{80,}$/m, 'Frontmatter description must explain when the skill triggers.');
requireMatch(/^argument-hint:\s*.+$/m, 'Frontmatter argument-hint is missing.');
requireMatch(/^version:\s*\d+\.\d+\.\d+$/m, 'Frontmatter version must use semver.');
requireMatch(/unofficial/i, 'SKILL.md must state that the skill is unofficial.');
requireMatch(/redesign/i, 'SKILL.md must define the redesign verb.');
requireMatch(/audit/i, 'SKILL.md must define the audit verb.');

const requiredFiles = [
  'README.md',
  'LICENSE',
  'skills/govstyle-my/references/myds-foundation.md',
  'skills/govstyle-my/references/patterns.md',
  'skills/govstyle-my/references/laravel-vue.md',
  'skills/govstyle-my/references/audit-checklist.md',
  'skills/govstyle-my/assets/gov-components.css',
  'skills/govstyle-my/assets/myds-tokens.css',
  'skills/govstyle-my/scripts/govlint.mjs',
  'examples/badan-khairat/index.html',
  'examples/sistem-laporan/index.html',
  'eval/prompts.md',
  '.claude-plugin/plugin.json',
  '.claude-plugin/marketplace.json'
];

for (const file of requiredFiles) {
  try {
    await access(path.join(root, file));
  } catch {
    failures.push(`Missing required file: ${file}`);
  }
}

const plugin = JSON.parse(await readFile(path.join(root, '.claude-plugin/plugin.json'), 'utf8'));
const marketplace = JSON.parse(await readFile(path.join(root, '.claude-plugin/marketplace.json'), 'utf8'));
if (plugin.name !== 'govstyle-my') failures.push('Plugin manifest name must be govstyle-my.');
if (!plugin.version) failures.push('Plugin manifest version is missing.');
if (!plugin.description) failures.push('Plugin manifest description is missing.');
if (!plugin.author?.name) failures.push('Plugin manifest author.name is missing.');
if (!Array.isArray(plugin.skills) || !plugin.skills.includes('./skills')) {
  failures.push('Plugin manifest must declare ./skills.');
}
if (marketplace.name !== 'govstyle-my') failures.push('Marketplace name must be govstyle-my.');
if (!marketplace.owner?.name) failures.push('Marketplace owner.name is missing.');
const entry = marketplace.plugins?.find((item) => item.name === 'govstyle-my');
if (!entry) failures.push('Marketplace must list the govstyle-my plugin.');
else if (entry.source !== './') failures.push('Marketplace plugin source must be ./ for the root plugin.');
else if (entry.name !== plugin.name) failures.push('Marketplace entry name must match plugin manifest name.');

const readme = await readFile(path.join(root, 'README.md'), 'utf8');
if (readme.includes('YOUR_GITHUB_USERNAME')) {
  failures.push('README.md still contains YOUR_GITHUB_USERNAME.');
}
if (!readme.includes('/plugin marketplace add syahmiAbdulHalim/govstyle-my')) {
  failures.push('README.md must document Claude Code marketplace installation.');
}
if (!readme.includes('/plugin install govstyle-my@govstyle-my')) {
  failures.push('README.md must document Claude Code plugin installation.');
}
if (!/not made, endorsed, or maintained/i.test(readme)) {
  failures.push('README.md must carry the unofficial disclaimer.');
}

if (failures.length > 0) {
  for (const failure of failures) console.error(`FAIL ${failure}`);
  process.exit(1);
}

console.log('Skill validation passed.');
