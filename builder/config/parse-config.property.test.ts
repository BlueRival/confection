// Property tests of the edge that takes a config: whatever a config file holds, the builder either gets a config or one error that says what is wrong.
import { describe, expect, it } from 'vitest';
import * as fc from 'fast-check';
import fs from 'node:fs';
import path from 'node:path';
import { z } from 'zod';
import { BuilderError } from '../pipeline/builder-error.ts';
import { parseConfig } from './parse-config.ts';
import type { Config } from './schema.ts';

// A fixed seed: a failing run fails the same way every time, and fast-check prints the value that failed.
const RUNS = { seed: 20261220, numRuns: 200 } as const;
const FIXTURE = z
  .record(z.string(), z.json())
  .parse(JSON.parse(fs.readFileSync(path.join(import.meta.dirname, '..', 'fixtures', 'public.json'), 'utf8')));

/** What parseConfig did with the value: the config, or the error it threw. */
function outcomeOf<Raw>(raw: Raw): { readonly config?: Config; readonly error?: Error } {
  try {
    return { config: parseConfig(raw) };
  } catch (error) {
    return { error: error instanceof Error ? error : new Error(String(error)) };
  }
}

describe('any value a config file can hold', () => {
  it('gives a config or a BuilderError, never another error', async () => {
    await fc.assert(
      fc.property(fc.jsonValue(), (raw) => {
        const { error } = outcomeOf(raw);
        expect(error === undefined || error instanceof BuilderError).toBe(true);
      }),
      RUNS,
    );
  });

  it('gives a config that is itself a valid config, and parses to the same config again', async () => {
    await fc.assert(
      fc.property(fc.dictionary(fc.constantFrom('prefix', 'name', 'schema', 'theme'), fc.jsonValue()), (raw) => {
        const { config } = outcomeOf(raw);
        if (config !== undefined) {
          expect(parseConfig(config)).toEqual(config);
        }
      }),
      RUNS,
    );
  });
});

describe('a valid config with one top-level value replaced', () => {
  it('still parses, or its error names the key that was replaced', async () => {
    await fc.assert(
      fc.property(fc.constantFrom(...Object.keys(FIXTURE)), fc.jsonValue(), (key, value) => {
        const { error } = outcomeOf({ ...FIXTURE, [key]: value });
        if (error !== undefined) {
          expect(error instanceof BuilderError && error.message.includes(key)).toBe(true);
        }
      }),
      RUNS,
    );
  });
});
