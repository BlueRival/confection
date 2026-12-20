import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'vitest';
import { z } from 'zod';
import { parseWith } from '../.github/scripts/parse.mts';

const zodOf = z.looseObject({ zod: z.string() });

function read(file: string): string {
  return readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
}

describe('.github/scripts/package.json', () => {
  it('pins the zod that the tests of the release scripts run on', () => {
    const scripts = parseWith(
      z.looseObject({ dependencies: zodOf }),
      JSON.parse(read('.github/scripts/package.json')),
      '.github/scripts/package.json is not valid',
    );
    const development = parseWith(
      z.looseObject({ dependencies: zodOf }),
      JSON.parse(read('package.json')),
      'package.json is not valid',
    );

    assert.equal(scripts.dependencies.zod, development.dependencies.zod);
  });
});
