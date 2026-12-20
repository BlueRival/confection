import { describe, expect, it } from 'vitest';
import { readArguments } from './arguments.ts';

describe('the words after the command', () => {
  it.each([
    {
      what: 'a config alone',
      words: ['build', 'brand.json'],
      request: { command: 'build', config: 'brand.json', out: 'design-system', name: undefined },
    },
    {
      what: 'a folder and a name',
      words: ['build', 'brand.json', '--out', 'packages/ui', '--name', '@acme/ui'],
      request: { command: 'build', config: 'brand.json', out: 'packages/ui', name: '@acme/ui' },
    },
    {
      what: 'short options before the config',
      words: ['build', '-o', 'ui', '-n', 'ui', 'brand.json'],
      request: { command: 'build', config: 'brand.json', out: 'ui', name: 'ui' },
    },
    { what: 'nothing', words: [], request: { command: 'help' } },
    { what: 'help for a build', words: ['build', '--help'], request: { command: 'help' } },
    { what: 'the version', words: ['-v'], request: { command: 'version' } },
  ])('make a request of $what', ({ words, request }) => {
    expect(readArguments(words)).toEqual(request);
  });

  it.each([
    { what: 'no config', words: ['build'] },
    { what: 'two configs', words: ['build', 'one.json', 'two.json'] },
    { what: 'a command that does not exist', words: ['make', 'brand.json'] },
    { what: 'an option that does not exist', words: ['build', 'brand.json', '--folder', 'ui'] },
    { what: 'an empty folder', words: ['build', 'brand.json', '--out', ''] },
  ])('stop with how the command is used for $what', ({ words }) => {
    expect(() => readArguments(words)).toThrow(/Usage: confection build <config\.json>/);
  });
});
