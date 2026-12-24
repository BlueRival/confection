import { describe, expect, it } from 'vitest';
import { flatOf, tokenSchema, tokensCss } from './token-css.ts';
import type { Token } from './token-css.ts';
import type { JsonValue } from '../../pipeline/schemas.ts';

const NAMES = { prefix: 'zz', space: 'space', theme: 'light' } as const;
const tokenOf = (path: string, type: string, value: JsonValue, written: JsonValue = value, filePath = 'a.tokens.json'): Token =>
  tokenSchema.parse({ path: path.split('.'), $type: type, $value: value, $description: 'A token.', original: { $value: written }, filePath });
const INK = tokenOf('color.ink', 'color', { hex: '#111111' });
const DARK_INK = tokenOf('color.ink', 'color', { hex: '#EEEEEE' }, undefined, 'a.dark.tokens.json');
const TEXT = tokenOf('color.text', 'color', { hex: '#111111' }, '{color.ink}');

describe('the custom properties of the tokens', () => {
  it('has in the dark theme the tokens that are other there, and the tokens that point at them', () => {
    const dark = tokensCss(NAMES, [INK, TEXT], [DARK_INK, TEXT]).split('dark').slice(1).join('dark');
    expect(dark).toContain('--zz-color-ink: #EEEEEE;');
    expect(dark).toContain('--zz-color-text: var(--zz-color-ink);');
  });

  it.each([
    ['a token that the dark theme lost', [INK, TEXT], [DARK_INK], 'The dark theme has no token color.text'],
    ['a type that has no form in CSS', [tokenOf('a.b', 'riddle', 'x')], [], 'No CSS form for a.b (riddle)'],
    ['a font size of a text style that is a plain value', [tokenOf('type.body', 'typography', { fontSize: '12px' })], [], 'type.body: '],
    ['a text style that is text', [tokenOf('type.body', 'typography', 'x')], [], 'type.body: fontFamily must be a token reference'],
    ['a text style that is a list', [tokenOf('type.body', 'typography', ['x'])], [], 'type.body: fontFamily must be a token reference'],
    ['a text style that is empty', [tokenOf('type.body', 'typography', null)], [], 'type.body: fontFamily must be a token reference'],
  ])('stops at %s', (_what, light, dark, message) => {
    expect(() => tokensCss(NAMES, light, dark)).toThrow(message);
  });
});

describe('the flat values of a theme', () => {
  it('stops at a text style whose reference names no token', () => {
    const refs = { fontFamily: '{font.body}', fontWeight: '{font.w}', fontSize: '{font.s}', letterSpacing: '{font.l}', lineHeight: '{font.h}' };
    expect(() => flatOf(NAMES, [tokenOf('type.body', 'typography', refs)])).toThrow(
      'type.body: fontFamily refers to font.body, which is not a token',
    );
  });
});
