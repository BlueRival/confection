// Property tests of what a user types after `confection`: any words give a request the command can carry out, or an error with the usage.
import { describe, expect, it } from 'vitest';
import * as fc from 'fast-check';
import { BuilderError } from '../pipeline/builder-error.ts';
import { readArguments, USAGE } from './arguments.ts';

// A fixed seed: a failing run fails the same way every time, and fast-check prints the value that failed.
const RUNS = { seed: 20261220, numRuns: 300 } as const;

// Words a user may type: options of the command, words that look like options, and any other text.
const word = fc.oneof(fc.constantFrom('build', '-o', '--out', '-n', '--name', '-v', '--version', '-h', '--help', '--', '-', '--x'), fc.string());
// A file name that cannot be taken for an option.
const fileName = fc.string({ minLength: 1 }).filter((name) => !name.startsWith('-'));

describe('any words after confection', () => {
  it('give a request or a BuilderError that holds the usage, never another error', async () => {
    await fc.assert(
      fc.property(fc.array(word, { maxLength: 6 }), (args) => {
        try {
          const request = readArguments(args);
          expect(['help', 'version', 'build']).toContain(request.command);
        } catch (error) {
          expect(error instanceof BuilderError && error.message.includes(USAGE)).toBe(true);
        }
      }),
      RUNS,
    );
  });

  it('ask for help whenever --help is among them', async () => {
    await fc.assert(
      fc.property(fc.array(fileName, { maxLength: 3 }), fc.nat(3), (args, at) => {
        expect(readArguments(args.toSpliced(at, 0, '--help'))).toEqual({ command: 'help' });
      }),
      RUNS,
    );
  });

  it('build the config file named, whatever its name, into the folder named', async () => {
    await fc.assert(
      fc.property(fileName, fileName, (config, out) => {
        expect(readArguments(['build', config, '--out', out])).toEqual({ command: 'build', config, out, name: undefined });
      }),
      RUNS,
    );
  });
});
