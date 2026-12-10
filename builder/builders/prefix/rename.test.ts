import { describe, expect, it } from 'vitest';
import { isRenamed, renamePrefix } from './rename.ts';

describe('renamePrefix', () => {
  it.each([
    ['a tag', '<bx-button>', '<ab-button>'],
    ['a class', '.bx-card__title', '.ab-card__title'],
    ['a custom property', 'var(--bx-space-200)', 'var(--ab-space-200)'],
    ['a cascade layer', '@layer bx.elements', '@layer ab.elements'],
    ['a listener of an event', 'onBx-change={go}', 'onAb-change={go}'],
    ['the prefix inside a longer word', 'inbx-store', 'inbx-store'],
    ['the prefix as a plain word', 'a bx of things', 'a bx of things'],
  ])('renames %s', (_what, from, to) => {
    expect(renamePrefix(from, 'bx', 'ab')).toBe(to);
  });

  it('gives the text back when the prefix is the same', () => {
    expect(renamePrefix('<bx-button>', 'bx', 'bx')).toBe('<bx-button>');
  });
});

describe('isRenamed', () => {
  it.each([['a.ts', true], ['a.tsx', true], ['a.css', true], ['a.html', false], ['a.woff2', false]])('%s: %s', (file, expected) => {
    expect(isRenamed(file)).toBe(expected);
  });
});
