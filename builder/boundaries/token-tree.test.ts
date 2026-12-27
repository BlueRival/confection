import { describe, expect, it } from 'vitest';
import { aliasTarget, filesForMode, isAlias } from '../services/token-values.ts';
import { isToken, parseTokenTree } from './token-tree.ts';

const COLOR = { $type: 'color', $value: { colorSpace: 'srgb', components: [1, 0, 0], hex: '#FF0000' } };

describe('parseTokenTree', () => {
  it('reads a tree of groups and tokens', () => {
    const tree = parseTokenTree(JSON.stringify({ color: { red: COLOR, alias: { $type: 'color', $value: '{color.red}' } } }), 'a.tokens.json');
    const group = tree['color'];
    expect(group !== undefined && !isToken(group) && group['red'] !== undefined && isToken(group['red'])).toBe(true);
  });

  it.each([
    ['text that is not JSON', '{', 'a.tokens.json: '],
    [
      'a member that is neither a token nor a group',
      JSON.stringify({ color: { red: 3 } }),
      'a.tokens.json: color.red: this is neither a token nor a group',
    ],
    ['a file that is not a group', '3', 'a.tokens.json: the file: this is neither a token nor a group'],
    [
      'a token with a value of the wrong kind',
      JSON.stringify({ color: { red: { $type: 'color', $value: { hex: 3 } } } }),
      'a.tokens.json: color.red: ',
    ],
    ['a group whose name starts with $', JSON.stringify({ $color: { red: COLOR } }), 'a.tokens.json: '],
    [
      'groups nested deeper than the call stack reaches',
      `${'{"a":'.repeat(100000)}{}${'}'.repeat(100000)}`,
      'a.tokens.json: the groups are nested too deep to read',
    ],
  ])('refuses %s and names the place', (_what, text, message) => {
    expect(() => parseTokenTree(text, 'a.tokens.json')).toThrow(message);
  });
});

it('refuses a file whose groups are nested too deep to read', () => {
  const depth = 20_000;
  expect(() => parseTokenTree('{"a":'.repeat(depth) + '{}' + '}'.repeat(depth), 'a.tokens.json')).toThrow(
    'a.tokens.json: the groups are nested too deep to read',
  );
});

describe('an alias', () => {
  it.each([
    ['{color.red}', true],
    ['color.red', false],
    ['{}', false],
    [3, false],
  ])('%s is an alias: %s', (value, expected) => {
    expect(isAlias(value)).toBe(expected);
  });

  it('names its target', () => {
    expect(aliasTarget('{color.red}')).toBe('color.red');
    expect(() => aliasTarget('color.red')).toThrow('Not an alias: color.red');
  });
});

describe('filesForMode', () => {
  it('gives every file except the files of the other mode, in order', () => {
    const files = ['a.tokens.json', 'b.dark.tokens.json', 'c.light.tokens.json'];
    expect(filesForMode('light', files)).toEqual(['a.tokens.json', 'c.light.tokens.json']);
    expect(filesForMode('dark', files)).toEqual(['a.tokens.json', 'b.dark.tokens.json']);
  });
});
