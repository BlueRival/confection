import { describe, expect, it } from 'vitest';
import { readTokens } from './read-tokens.ts';
import type { TokenFile } from './read-tokens.ts';
import type { JsonValue } from '../../pipeline/schemas.ts';

const size = (value: JsonValue) => ({ $type: 'dimension', $description: 'A size.', $value: value });
const px = (value: number) => ({ value, unit: 'px' });
const file = (name: string, tree: JsonValue): TokenFile => ({ path: `/work/${name}.tokens.json`, text: JSON.stringify(tree) });
const valuesOf = (...files: readonly TokenFile[]) => readTokens(files).map((token) => [token.path.join('.'), token.$value]);

describe('readTokens', () => {
  it('follows an alias through other aliases and other files, and keeps what the file wrote', () => {
    const files = [file('b', { gap: { small: size('{step.one}') } }), file('a', { step: { one: size('{step.base}'), base: size(px(4)) } })];
    const [small] = readTokens(files);
    expect(small).toMatchObject({ path: ['gap', 'small'], filePath: '/work/b.tokens.json', $value: px(4), original: { $value: '{step.one}' } });
  });

  it('puts the tokens of a group together, where the first file that has the group puts it', () => {
    const files = [file('a', { color: { red: size(px(1)) }, gap: { small: size(px(2)) } }), file('b', { color: { blue: size(px(3)) } })];
    expect(valuesOf(...files).map(([name]) => name)).toEqual(['color.red', 'color.blue', 'gap.small']);
  });

  it('follows the aliases at the ends of a fluid size', () => {
    const fluid = { min: '{step.one}', max: '{step.two}', minViewport: '320px', maxViewport: '1440px' };
    const title = { ...size(px(1)), $extensions: { cf: { fluid, textTransform: 'uppercase' } } };
    const [read] = readTokens([file('a', { title, step: { one: size(px(4)), two: size(px(8)) } })]);
    expect(read?.$extensions).toEqual({ cf: { fluid: { ...fluid, min: px(4), max: px(8) }, textTransform: 'uppercase' } });
  });

  it('reads a file whose folder has the characters of a file pattern in its name', () => {
    expect(readTokens([{ path: '/work/{a,b}/[x]*.tokens.json', text: JSON.stringify({ gap: size(px(2)) }) }])[0]?.filePath).toBe(
      '/work/{a,b}/[x]*.tokens.json',
    );
  });

  it.each([
    [
      'an alias that points at nothing',
      [file('a', { gap: size('{step.none}') })],
      '/work/a.tokens.json: gap points at step.none, which is not a token',
    ],
    ['an alias that points at a group', [file('a', { gap: size('{step}'), step: { one: size(px(1)) } })], 'gap points at step, which is not a token'],
    [
      'aliases that point at each other',
      [file('a', { one: size('{two}'), two: size('{one}') })],
      '/work/a.tokens.json: one points back at itself: one, two, one',
    ],
    [
      'the same token in two files',
      [file('a', { gap: size(px(1)) }), file('b', { gap: size(px(2)) })],
      '/work/b.tokens.json: gap is already in /work/a.tokens.json',
    ],
    [
      'a token in one file that is a group in another',
      [file('a', { gap: size(px(1)) }), file('b', { gap: { small: size(px(2)) } })],
      '/work/b.tokens.json: gap is already in /work/a.tokens.json',
    ],
    ['a token without a type', [file('a', { gap: { $value: 1, $description: 'A gap.' } })], '/work/a.tokens.json: gap: '],
    ['a file that is not JSON', [{ path: '/work/a.tokens.json', text: '{' }], '/work/a.tokens.json: '],
  ])('refuses %s, and says where', (_what, files, message) => {
    expect(() => readTokens(files)).toThrow(message);
  });
});
