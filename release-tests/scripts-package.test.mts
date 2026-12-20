import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, it } from 'vitest';
import { z } from 'zod';
import { parseWith } from '../.github/scripts/parse.mts';

const zodOf = z.looseObject({ zod: z.string() });

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SCRIPTS = join(ROOT, '.github/scripts');

function read(file: string): string {
  return readFileSync(join(ROOT, file), 'utf8');
}

const IMPORT = /(?:^|\n)\s*(?:import|export)\s[^'"]*?from\s+'([^']+)'|(?:^|\n)\s*import\s+'([^']+)'/gu;

// The specifiers of the import and export statements of a file.
const importsOf = (file: string): string[] => [...readFileSync(file, 'utf8').matchAll(IMPORT)].map((match) => match[1] ?? match[2] ?? '');

// What is wrong with one specifier of a file, or null. A package resolves from the folder of the file that
// imports it, so only a file in .github/scripts reaches what .github/scripts/package.json installs.
function faultOf(file: string, specifier: string, listed: ReadonlySet<string>): string | null {
  if (specifier.startsWith('node:') || specifier.startsWith('.')) {
    return null;
  }
  const name = specifier
    .split('/')
    .slice(0, specifier.startsWith('@') ? 2 : 1)
    .join('/');
  const inScripts = !relative(SCRIPTS, file).startsWith('..');
  return inScripts && listed.has(name) ? null : `${relative(ROOT, file)} imports ${specifier}`;
}

// Every import that the release scripts load, through every file they reach, that their own install
// does not hold. An explicit stack walks the files.
function unreachable(listed: ReadonlySet<string>): string[] {
  const stack = readdirSync(SCRIPTS)
    .filter((name) => name.endsWith('.mts'))
    .map((name) => join(SCRIPTS, name));
  const seen = new Set<string>(stack);
  const faults: string[] = [];
  for (let file = stack.pop(); file !== undefined; file = stack.pop()) {
    for (const specifier of importsOf(file)) {
      const fault = faultOf(file, specifier, listed);
      if (fault !== null) {
        faults.push(fault);
      }
      const next = specifier.startsWith('.') ? resolve(dirname(file), specifier) : '';
      if (next !== '' && !seen.has(next)) {
        seen.add(next);
        stack.push(next);
      }
    }
  }
  return faults.toSorted();
}

describe('.github/scripts/package.json', () => {
  it('pins the zod that the tests of the release scripts run on', () => {
    const scripts = parseWith(
      z.looseObject({ dependencies: zodOf }),
      JSON.parse(read('.github/scripts/package.json')),
      '.github/scripts/package.json is not valid',
    );
    const development = parseWith(z.looseObject({ dependencies: zodOf }), JSON.parse(read('package.json')), 'package.json is not valid');

    assert.equal(scripts.dependencies.zod, development.dependencies.zod);
  });

  it('holds every package that the release scripts load, through every file they reach', () => {
    const scripts = parseWith(
      z.looseObject({ dependencies: z.record(z.string(), z.string()) }),
      JSON.parse(read('.github/scripts/package.json')),
      '.github/scripts/package.json is not valid',
    );

    assert.deepEqual(unreachable(new Set(Object.keys(scripts.dependencies))), []);
  });
});
