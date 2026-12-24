// The lint rules of our own, each run on small pieces of code by the rule tester of the linter.

import fs from 'node:fs';
import { RuleTester } from 'oxlint/plugins-dev';
import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import plugin from './rules.mts';

// The rule tester takes a function that returns nothing; the one of vitest returns a suite.
RuleTester.describe = (text, run) => {
  describe(text, run);
};
RuleTester.it = it;

const tester = new RuleTester();
const { rules } = plugin;

tester.run('no-unknown', rules['no-unknown'], {
  valid: [
    { code: 'const text: string = value;', filename: 'file.ts' },
    { code: "// unknown\nconst text = 'unknown';", filename: 'file.ts' },
    { code: 'const unknown = 1;', filename: 'file.ts' },
  ],
  invalid: [
    {
      code: 'function read(value: unknown): void {}',
      filename: 'file.ts',
      errors: [{ message: 'unknown switches the type check off. Parse the value with a schema.', line: 1 }],
    },
    { code: 'const list: readonly unknown[] = [];', filename: 'file.ts', errors: 1 },
    { code: 'const map: Record<string, unknown> = {};', filename: 'file.ts', errors: 1 },
    { code: 'const thing = value as unknown as string;', filename: 'file.ts', errors: 1 },
  ],
});

tester.run('no-fixed-text', rules['no-fixed-text'], {
  valid: [
    { code: "const a = <p>{textOf(host, 'columns')}</p>;", filename: 'file.tsx' },
    { code: 'const a = <p>({note}): "{shown}"</p>;', filename: 'file.tsx' },
    { code: 'const a = <p class="cf-note">\n  {text}\n</p>;', filename: 'file.tsx' },
  ],
  invalid: [
    {
      code: 'const a = <p>{count} selected</p>;',
      filename: 'file.tsx',
      errors: [{ message: 'These words stay English in every language. Take them from the language files with textOf.', line: 1 }],
    },
    { code: 'const a = <p>{count} of {total} shown</p>;', filename: 'file.tsx', errors: 2 },
  ],
});

tester.run('no-recursion', rules['no-recursion'], {
  valid: [
    'function count(list) { let n = 0; for (const item of list) { n += 1; } return n; }',
    // Another function of the same name, called from outside it.
    'function walk() {} function run() { walk(); }',
    // A call through `this` is not followed.
    'class Tree { walk() { this.walk(); } }',
    // A function with no name cannot call itself by one.
    '[1].map(function () { return 1; });',
    // A call after the function ends.
    'const step = () => 1; step();',
  ],
  invalid: [
    {
      code: 'function walk(node) { walk(node.next); }',
      errors: [{ message: 'This function calls itself. Use a loop or an explicit stack.', line: 1 }],
    },
    { code: 'const walk = (node) => walk(node.next);', errors: 1 },
    { code: 'const walk = function (node) { return walk(node); };', errors: 1 },
    { code: 'const outer = function inner() { inner(); };', errors: 1 },
    // A call from a function inside it is still a call to itself.
    { code: 'function walk(list) { list.forEach((item) => walk(item)); }', errors: 1 },
  ],
});

// The files that the rule no-unknown leaves alone, as `.oxlintrc.json` lists them.
function exemptFromNoUnknown(): string[] {
  const text = fs.readFileSync('.oxlintrc.json', 'utf8').replaceAll(/^\s*\/\/.*$/gm, '');
  const config = z
    .object({ overrides: z.array(z.object({ files: z.array(z.string()), rules: z.record(z.string(), z.string()) })) })
    .parse(JSON.parse(text));
  return config.overrides.filter((override) => override.rules['confection/no-unknown'] === 'off').flatMap((override) => override.files);
}

// The type unknown in code, after comments and strings are taken out.
const USES_UNKNOWN = /\bunknown\b/;
const COMMENTS_AND_STRINGS = /\/\*[\s\S]*?\*\/|\/\/.*$|'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|`(?:\\.|[^`\\])*`/gm;

describe('the files that the rule no-unknown leaves alone', () => {
  it('each still uses the type unknown, so the list only shrinks', () => {
    const files = exemptFromNoUnknown();
    const clean = files.filter((file) => !USES_UNKNOWN.test(fs.readFileSync(file, 'utf8').replaceAll(COMMENTS_AND_STRINGS, '')));
    expect(files.length).toBeGreaterThan(0);
    expect(clean).toEqual([]);
  });
});
