import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterAll, expect, it } from 'vitest';
import { removeInside } from '../../pipeline/remove-tree.ts';
import { reportGuidance } from './check-guidance.ts';

const BASE = fs.realpathSync(os.tmpdir());
const components = fs.mkdtempSync(path.join(BASE, 'guidance-'));
afterAll(() => removeInside(BASE, components));

const GOOD = ['When to use', 'When not to use', 'Content rules', 'Accessibility', 'Related items'].map((heading) => `## ${heading}\n\n- A line.\n`).join('\n');

function write(id: string, text: string): void {
  fs.mkdirSync(path.join(components, id));
  fs.writeFileSync(path.join(components, id, `${id}.guidance.md`), text);
}

write('accordion', GOOD.replace('## Related items', '## Related'));
write('button', GOOD);
write('tabs', GOOD.replace('## Accessibility\n\n- A line.', '## Accessibility\n'));
fs.writeFileSync(path.join(components, 'button', 'button.samples.ts'), '');
fs.mkdirSync(path.join(components, 'card'));
fs.writeFileSync(path.join(components, 'card', 'card.samples.ts'), '');

it('prints the problems of every file, each with the place of its file, and ends with 1', () => {
  const lines: string[] = [];
  expect(reportGuidance(components, (line) => lines.push(line))).toBe(1);
  expect(lines).toEqual([
    'accordion/accordion.guidance.md: the section "Related" is not a section of guidance',
    'accordion/accordion.guidance.md: the section "Related items" is missing',
    'card/card.samples.ts: the element has no guidance',
    'tabs/tabs.guidance.md: the section "Accessibility" is empty',
  ]);
});

it('prints nothing for good files, and ends with 0', () => {
  const lines: string[] = [];
  expect(reportGuidance(path.join(components, 'button'), (line) => lines.push(line))).toBe(0);
  expect(lines).toEqual([]);
});
