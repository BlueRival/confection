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
  .object({ test: z.object({ run: z.string() }), real: z.array(z.object({ run: z.string() })) })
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
  const chosen = commands.flatMap((command) => command.match(/(?<=--project )[a-z-]+/gu) ?? []);
  expect(chosen.toSorted()).toEqual([...ENGINE_NAMES, 'angular-html', 'react-vue'].toSorted());
  expect(['angular-html', 'react-vue'].flatMap((name) => name.split('-')).toSorted()).toEqual(APPLICATIONS.toSorted());
});
