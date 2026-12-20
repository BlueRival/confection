import { describe, expect, it } from 'vitest';
import { tokenUsesOf } from './token-uses.ts';

const TOKENS = new Map([
  ['--zz-space-1', 'space.1'],
  ['--zz-space-10', 'space.10'],
  ['--zz-color-text', 'color.text'],
]);
const usesOf = (...sheets: readonly string[]) => tokenUsesOf(sheets, TOKENS);

describe('tokenUsesOf', () => {
  it('counts every read of a token, the most used token first, with the CSS properties by how often they read it', () => {
    expect(usesOf('.a{color:var(--zz-color-text);gap:var(--zz-space-1);padding:var(--zz-space-1) var(--zz-space-1)}')).toEqual([
      { name: 'space.1', uses: 3, properties: ['padding', 'gap'] },
      { name: 'color.text', uses: 1, properties: ['color'] },
    ]);
  });

  it('puts tokens and properties that are read equally often in the order of their names', () => {
    expect(usesOf('.a{width:var(--zz-space-1);height:var(--zz-space-1);color:var(--zz-color-text);fill:var(--zz-color-text)}')).toEqual([
      { name: 'color.text', uses: 2, properties: ['color', 'fill'] },
      { name: 'space.1', uses: 2, properties: ['height', 'width'] },
    ]);
  });

  it('follows a custom property to the CSS properties that read it, through another custom property and another sheet', () => {
    expect(usesOf('.a{--_ink:var(--zz-color-text);--_line:var(--_ink)}', '.b{border-color:var(--_line);color:var(--_ink)}')).toEqual([
      { name: 'color.text', uses: 1, properties: ['border-color', 'color'] },
    ]);
  });

  it('ends at custom properties that read each other', () => {
    expect(usesOf('.a{--_a:var(--_b,var(--zz-color-text));--_b:var(--_a);color:var(--_b)}')).toEqual([
      { name: 'color.text', uses: 1, properties: ['color'] },
    ]);
  });

  it('gives no CSS property for a token that only a custom property of no reader holds', () => {
    expect(usesOf('.a{--zz-gap:var(--zz-space-1)}')).toEqual([{ name: 'space.1', uses: 1, properties: [] }]);
  });

  it('takes a token by its whole name', () => {
    expect(usesOf('.a{gap:var(--zz-space-10)}').map((use) => use.name)).toEqual(['space.10']);
  });

  it('reads the last declaration of a rule with no semicolon, a fallback, a calculation, and a rule inside a rule', () => {
    expect(
      usesOf('.a{&:hover{gap:calc(2 * var( --zz-space-1 ))}@media (width > 1px){margin:var(--_x, var(--zz-space-10))}}').map(
        ({ name, properties }) => [name, properties],
      ),
    ).toEqual([
      ['space.1', ['gap']],
      ['space.10', ['margin']],
    ]);
  });

  it('takes nothing from a comment, from a custom property that is no token, or from a sheet with no token', () => {
    expect(usesOf('/* color: var(--zz-color-text); */.a{color:var(--zz-other)}', '')).toEqual([]);
  });
});
