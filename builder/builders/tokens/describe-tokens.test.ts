import { describe, expect, it } from 'vitest';
import { describeTokens } from './describe-tokens.ts';
import { tokenSchema } from './token-css.ts';
import type { Token } from './token-css.ts';
import type { JsonValue } from '../../pipeline/schemas.ts';

const NAMES = { prefix: 'zz', space: 'space', theme: 'light' } as const;
const tokenOf = (
  path: string,
  type: string,
  value: JsonValue,
  changes: { readonly written?: JsonValue; readonly description?: string } = {},
): Token =>
  tokenSchema.parse({
    path: path.split('.'),
    $type: type,
    $value: value,
    $description: changes.description ?? `About ${path}.`,
    original: { $value: changes.written ?? value },
    filePath: 'a.tokens.json',
  });
const ink = tokenOf('color.ink', 'color', { hex: '#111111' });
const text = (value: string): Token => tokenOf('color.text', 'color', { hex: value }, { written: '{color.ink}' });

describe('describeTokens', () => {
  it('gives a token its name, its custom property, its type, what it is for, and its value in each theme', () => {
    expect(describeTokens(NAMES, [ink], [tokenOf('color.ink', 'color', { hex: '#EEEEEE' })])).toEqual([
      {
        name: 'color.ink',
        property: '--zz-color-ink',
        type: 'color',
        description: 'About color.ink.',
        light: { value: '#111111' },
        dark: { value: '#EEEEEE' },
      },
    ]);
  });

  it('keeps the token that a value points at, in the theme that points', () => {
    const [, found] = describeTokens(NAMES, [ink, text('#111111')], [ink, tokenOf('color.text', 'color', { hex: '#222222' })]);
    expect([found?.light, found?.dark]).toEqual([{ value: '#111111', alias: 'color.ink' }, { value: '#222222' }]);
  });

  it('gives the description of the dark theme when it is another one', () => {
    const [found] = describeTokens(NAMES, [ink], [tokenOf('color.ink', 'color', { hex: '#EEEEEE' }, { description: 'The light ink.' })]);
    expect(found?.dark.description).toBe('The light ink.');
  });

  // "none" is not allowed beside other shadows: the browser then drops the whole list, and with it the outline of a selected part.
  it('gives a level with no shadow a value that still works in a list of shadows', () => {
    const none = { value: 0, unit: 'px' };
    const level = tokenOf('elevation.1', 'shadow', { color: { hex: '#000000', alpha: 0 }, offsetX: none, offsetY: none, blur: none, spread: none });
    expect(describeTokens(NAMES, [level], [level])[0]?.light.value).toBe('0 0 #0000');
  });

  it('gives a breakpoint its custom media query', () => {
    const width = tokenOf('breakpoint.md', 'dimension', { value: 768, unit: 'px' });
    expect(describeTokens(NAMES, [width], [width])[0]?.customMedia).toMatch(/^--zz-.*md$/);
  });

  it('stops at a token that the dark theme does not have', () => {
    expect(() => describeTokens(NAMES, [ink], [])).toThrow('The dark theme has no token color.ink');
  });
});
