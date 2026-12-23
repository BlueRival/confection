// README.md follows the layout of the open-source standard (C16), as npm shows it: the title, the mascot, the badge row, the parts in their order,
// full https addresses for every link and picture, and code in fenced blocks with their language (L10).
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
  expect(readme.split('\n').slice(0, 4)).toEqual([
    '# confection',
    '',
    '<img src="https://bluerival.com/oss/confection/_assets/_mascot/icon_center_300.png" alt="The confection peacock" width="180" align="right">',
    '',
  ]);
  expect(badges.map(({ name }) => name)).toEqual([
    'Tests',
    'Security',
    'OpenSSF Scorecard',
    'OpenSSF Best Practices',
    'npm',
    'Socket Badge',
    'License: MIT',
  ]);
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
    'https://www.bestpractices.dev/projects/18624',
    'https://www.npmjs.com/package/confection',
    'https://badge.socket.dev/npm/package/confection',
    'blob/main/LICENSE',
  ]);
});

const lines = readme.split('\n');
const headings = lines.filter((line) => line.startsWith('## '));
const at = (line: string): number => lines.indexOf(line);

it('has the parts of the standard, in their order', () => {
  const sentence = lines.findIndex((line) => /^\*\*[^*].*\.\*\*$/u.test(line));
  const links = at(
    '[Documentation and examples](https://bluerival.com/oss/confection) · [Change log](https://github.com/BlueRival/confection/blob/main/CHANGELOG.md)',
  );
  const bullets = lines.filter((line, index) => index > links && index < at('<br clear="right">') && line.startsWith('- **'));
  expect(sentence).toBeGreaterThan(lines.findLastIndex((line) => line.startsWith('[![')));
  expect(links).toBeGreaterThan(sentence);
  expect(bullets.length).toBeGreaterThanOrEqual(3);
  expect(bullets.length).toBeLessThanOrEqual(6);
  expect(at('<br clear="right">')).toBeLessThan(at('## Install'));
  const order = [
    '## Install',
    '## Quick start',
    '## Command and functions',
    '## Usage',
    '## Versions and Support',
    '## Contribute',
    '## Security',
    '## License',
  ];
  expect(headings.filter((heading) => order.includes(heading))).toEqual(order);
  expect(headings.slice(-4)).toEqual(order.slice(-4));
});

it('links each export in the table to its section', () => {
  const table = lines.slice(at('## Command and functions'), at('## Usage')).filter((line) => line.startsWith('| ['));
  const anchors = table.flatMap((line) => [...line.matchAll(/\]\(#([\w-]+)\)/gu)].map(([, anchor]) => anchor));
  const sections = lines
    .filter((line) => line.startsWith('### '))
    .map((line) =>
      line
        .slice(4)
        .toLowerCase()
        .replace(/[^\w\s-]/gu, '')
        .trim()
        .replace(/\s+/gu, '-'),
    );
  expect(table.length).toBeGreaterThan(0);
  expect(anchors.length).toBe(table.length);
  for (const anchor of anchors) {
    expect(sections).toContain(anchor);
  }
});

it('uses full https addresses for every link and picture, and a language on every code block', () => {
  const targets = [...readme.matchAll(/\]\(([^)\s]+)\)/gu), ...readme.matchAll(/src="([^"]+)"/gu)].map(([, target = '']) => target);
  expect(targets.filter((target) => !target.startsWith('https://') && !target.startsWith('#'))).toEqual([]);
  const fences = lines.filter((line) => line.startsWith('```'));
  expect(fences.filter((line, index) => index % 2 === 0 && line === '```')).toEqual([]);
});
