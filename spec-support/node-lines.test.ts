// The Node.js releases the tests of .github/workflows/tests.yml run the package on: the first release of each line it supports and the latest
// release of each. The first release of the oldest line is the one package.json names.
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { z } from 'zod';

const ROOT = path.resolve(import.meta.dirname, '..');
const read = (...parts: string[]): string => fs.readFileSync(path.join(ROOT, ...parts), 'utf8');
const oldest = z
  .object({ engines: z.object({ node: z.string().regex(/^>=\d+\.\d+\.\d+$/) }) })
  .parse(JSON.parse(read('package.json')))
  .engines.node.slice(2);
const [, listed = ''] = /^\s+node: \[([^\]]*)\]$/m.exec(read('.github', 'workflows', 'tests.yml')) ?? [];
const releases = listed.split(',').map((entry) => entry.trim().replaceAll("'", ''));

describe('the Node.js releases of the tests', () => {
  it('start with the oldest release package.json names', () => {
    expect(releases[0]).toBe(oldest);
  });

  it('hold, for each line, its first supported release and then its latest, the line of .nvmrc among them', () => {
    const pairs = Array.from({ length: releases.length / 2 }, (_, index) => releases.slice(index * 2, index * 2 + 2));
    expect(releases.length % 2).toBe(0);
    for (const [first = '', latest = ''] of pairs) {
      expect(first).toMatch(new RegExp(`^${latest}\\.\\d+\\.\\d+$`));
      expect(first === oldest || first === `${latest}.0.0`).toBe(true);
    }
    expect(pairs.map(([, latest]) => latest)).toContain(read('.nvmrc').trim());
  });
});
