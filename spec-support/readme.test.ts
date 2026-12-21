// The badge row at the top of README.md: each badge links to its source, and a workflow badge only names a workflow of this repository.
import fs from 'node:fs';
import path from 'node:path';
import { expect, it } from 'vitest';

const ROOT = path.resolve(import.meta.dirname, '..');
const readme = fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8');
const row = readme
  .split('\n')
  .slice(2)
  .filter((line) => line.startsWith('[!['))
  .join('\n');
const badges = [...row.matchAll(/\[!\[([^\]]+)\]\(([^)]+)\)\]\(([^)]+)\)/gu)].map(([, name = '', image = '', link = '']) => ({ name, image, link }));

it('opens with the badges whose sources exist, in the order of the open-source standard', () => {
  expect(readme.split('\n').slice(0, 2)).toEqual(['# Confection', '']);
  expect(badges.map(({ name }) => name)).toEqual(['Tests', 'Security', 'OpenSSF Scorecard', 'npm', 'Socket Badge', 'License: MIT']);
});

it('shows the status of workflows that this repository has', () => {
  const workflows = badges.flatMap(({ image }) => [...image.matchAll(/actions\/workflows\/([\w.-]+)\/badge\.svg/gu)].map(([, file]) => file));
  expect(workflows).toEqual(['tests.yml', 'security.yml']);
  for (const file of workflows) {
    expect(fs.existsSync(path.join(ROOT, '.github/workflows', file ?? ''))).toBe(true);
  }
  expect(badges.map(({ link }) => link.replace(/^https:\/\/github\.com\/BlueRival\/confection\//u, ''))).toEqual([
    ...workflows.map((file) => `actions/workflows/${file}`),
    'https://scorecard.dev/viewer/?uri=github.com/BlueRival/confection',
    'https://www.npmjs.com/package/confection',
    'https://badge.socket.dev/npm/package/confection',
    'LICENSE',
  ]);
});
