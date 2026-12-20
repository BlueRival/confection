import { expect, it } from 'vitest';
import { sideBySide } from './side-by-side.ts';
import type { Ended } from './side-by-side.ts';

// Runs that end only when the test says so, in the order it says.
function mockRuns() {
  const ends = new Map<string, (ended: Ended) => void>();
  const run = (name: string): Promise<Ended> =>
    new Promise((resolve) => {
      ends.set(name, resolve);
    });
  const end = (name: string, passed: boolean): void => ends.get(name)?.({ passed, output: `all of ${name}\n` });
  return { ends, run, end };
}

it('starts every script before one has ended, and prints each output whole as its script ends', async () => {
  const { ends, run, end } = mockRuns();
  const printed: string[] = [];
  const all = sideBySide(['build', 'test'], run, (text) => printed.push(text));
  expect([...ends.keys()]).toEqual(['build', 'test']);
  end('test', true);
  end('build', true);
  expect(await all).toBe(true);
  expect(printed).toEqual(['all of test\n', 'all of build\n']);
});

it('fails when one script fails, after the others have ended', async () => {
  const { run, end } = mockRuns();
  const printed: string[] = [];
  const all = sideBySide(['build', 'test'], run, (text) => printed.push(text));
  end('build', false);
  end('test', true);
  expect(await all).toBe(false);
  expect(printed).toEqual(['all of build\n', 'build failed\n', 'all of test\n']);
});
