// The tests of a pull request: .github/pipeline.json spreads them over machines, and together they are every test of `npm test` and every trial application.
import fs from 'node:fs';
import path from 'node:path';
import { expect, it } from 'vitest';
import { z } from 'zod';
import { ENGINE_NAMES } from '../library-tests/engines.ts';
import { APPLICATIONS } from '../trial-apps/install-app.ts';

const ROOT = path.resolve(import.meta.dirname, '..');
const read = (...parts: string[]): string => fs.readFileSync(path.join(ROOT, ...parts), 'utf8');
const { scripts } = z.object({ scripts: z.record(z.string(), z.string()) }).parse(JSON.parse(read('package.json')));
const pipeline = z
  .object({ outside: z.array(z.string()), test: z.object({ run: z.string() }), real: z.array(z.object({ run: z.string() })) })
  .parse(JSON.parse(read('.github', 'pipeline.json')));
const commands = [pipeline.test.run, ...pipeline.real.map(({ run }) => run)];
const namesIn = (text: string): string[] => text.match(/\b(?:test|check)(?::[a-z-]+)*\b/gu) ?? [];
// The scripts that the commands run, with those that they run in turn.
const run = new Set(commands.flatMap(namesIn).flatMap((name) => [name, ...namesIn(scripts[name] ?? '')]));

it('are every script that npm test runs', () => {
  const wanted = namesIn(scripts['test'] ?? '');
  expect(wanted).toContain('test:units');
  expect(wanted.filter((name) => !run.has(name))).toEqual([]);
});

it('are the framework tests of every engine, and every trial application', () => {
  const chosen = commands.flatMap((command) => command.match(/(?<=--project )[a-z0-9-]+/gu) ?? []);
  expect(chosen.toSorted()).toEqual([...ENGINE_NAMES, 'angular-ember-html-solid1', 'react-vue-astro-solid'].toSorted());
  expect(['angular-ember-html-solid1', 'react-vue-astro-solid'].flatMap((name) => name.split('-')).toSorted()).toEqual(APPLICATIONS.toSorted());
});

// A machine takes one part of the files: 1/2 is the first of two.
it('are every part of the library tests, each once', () => {
  const parts = commands
    .filter((command) => command.includes('test:packaging'))
    .map((command) => /--shard=(\d+)\/(\d+)$/u.exec(command)?.slice(1) ?? []);
  expect(parts.length).toBeGreaterThan(1);
  expect(parts).toEqual(parts.map((_, index) => [String(index + 1), String(parts.length)]));
});

// Both run at the same time, and vitest empties the folder of a run when it starts.
it('write the coverage of the units and of the components in folders that do not hold each other', () => {
  const folders = ['vitest.config.ts', 'vitest.spec.config.ts'].map((file) => /reportsDirectory: '([^']+)'/u.exec(read(file))?.[1] ?? 'coverage');
  const [units = '', components = ''] = folders;
  expect(`${components}/`.startsWith(`${units}/`)).toBe(false);
  expect(`${units}/`.startsWith(`${components}/`)).toBe(false);
});

// The release queue merges past a failed check of another company that is not in this list.
it('come with the checks of every company that looks at a pull request', () => {
  expect(pipeline.outside.toSorted()).toEqual(['socket', 'sonarcloud']);
});
