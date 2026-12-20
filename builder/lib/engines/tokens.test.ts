import { describe, expect, it } from 'vitest';
import { loadMode, resolveColor, setPath } from './tokens.ts';
import type { JsonValue } from '../../pipeline/schemas.ts';

const color = (value: JsonValue) => ({ $type: 'color', $description: 'A color.', $value: value });
const hex = (value: string) => ({ colorSpace: 'srgb', components: [0, 0, 0], hex: value });
const themeOf = (tree: JsonValue) => loadMode(new Map([['a.tokens.json', JSON.stringify({ color: tree })]]), 'light');

describe('the color of a token', () => {
  it('is the color at the end of its aliases', () => {
    expect(resolveColor('color.text', themeOf({ text: color('{color.ink}'), ink: color('{color.black}'), black: color(hex('#000000')) })).hex).toBe(
      '#000000',
    );
  });

  it.each([
    [
      'aliases that point at each other',
      { text: color('{color.ink}'), ink: color('{color.text}') },
      'Alias cycle: color.ink -> color.text -> color.ink',
    ],
    ['an alias that points at nothing', { text: color('{color.ink}') }, 'Alias target not found: color.ink'],
    ['a token that is not there', { ink: color(hex('#000000')) }, 'Token not found: color.text'],
    ['a token whose value is no color', { text: color(4) }, 'Token is not a color: color.text'],
  ])('stops at %s', (_what, tree, message) => {
    expect(() => resolveColor('color.text', themeOf(tree))).toThrow(message);
  });
});

describe('setPath', () => {
  it('refuses a path through a name that holds a value and no group', () => {
    expect(() => setPath<JsonValue>({ color: 'red' }, 'color.text', 1)).toThrow('Cannot make a group at color');
  });
});
