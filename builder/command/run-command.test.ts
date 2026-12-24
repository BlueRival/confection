import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { BuilderError } from '../pipeline/builder-error.ts';
import { runCommand } from './run-command.ts';

const PLACES = { confection: path.resolve(import.meta.dirname, '..', '..'), application: path.resolve('/work/app') };

// Runs the command with a mock of the build, and gives the code it ends with and what it prints.
async function run(words: readonly string[], build: NonNullable<Parameters<typeof runCommand>[2]['build']>) {
  const lines: string[] = [];
  const code = await runCommand(words, PLACES, { print: (line) => lines.push(line), build });
  return { code, text: lines.join('\n') };
}
const builds = (angular: boolean, out: string) => () =>
  Promise.resolve({ name: 'acme-ui', out: path.resolve(PLACES.application, out), prefix: 'acme', angular, report: ['type.host has no effect.'] });
const fails = () => Promise.reject(new BuilderError('The config is not valid:\nprefix: too long'));

describe('the command', () => {
  it('says what it built and how to add it to the application', async () => {
    const { code, text } = await run(['build', 'brand.json'], builds(true, 'packages/ui'));
    expect(code).toBe(0);
    expect(text).toContain('Built acme-ui in ./packages/ui. Its elements start with acme-, as in <acme-button>.');
    expect(text).toContain('npm install ./packages/ui');
    expect(text).not.toContain('Angular');
  });

  it('shows what the builder reports', async () => {
    const { text } = await run(['build', 'brand.json'], builds(true, 'ui'));
    expect(text).toContain('What the builder worked out from the config:\n- type.host has no effect.\n\nBuilt acme-ui');
  });

  it('names a folder outside the application from the application', async () => {
    expect((await run(['build', 'brand.json'], builds(true, '../ui'))).text).toContain(`npm install ${path.join('..', 'ui')}`);
  });

  it('says why there are no Angular wrappers', async () => {
    expect((await run(['build', 'brand.json'], builds(false, 'ui'))).text).toContain('@angular/compiler-cli is not installed here');
  });

  it('ends with 1 and the message alone when the build fails', async () => {
    const { code, text } = await run(['build', 'brand.json'], fails);
    expect(code).toBe(1);
    expect(text.endsWith('The config is not valid:\nprefix: too long')).toBe(true);
  });

  it('builds nothing for words that make no request', async () => {
    const { code, text } = await run(['bild'], () => Promise.reject(new Error('built')));
    expect(code).toBe(1);
    expect(text).toContain('Usage:');
    expect(text).not.toContain('built');
  });

  it('prints its version and its help', async () => {
    const { version } = JSON.parse(fs.readFileSync(path.join(PLACES.confection, 'package.json'), 'utf8')) as { version: string };
    expect(await run(['--version'], fails)).toEqual({ code: 0, text: version });
    expect((await run(['--help'], fails)).text).toContain('--out');
  });
});
