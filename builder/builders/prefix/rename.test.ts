import { describe, expect, it } from 'vitest';
import { isRenamed, renamePrefix } from './rename.ts';

describe('renamePrefix', () => {
  it.each([
    ['a tag', '<cf-button>', '<ab-button>'],
    ['a class', '.cf-card__title', '.ab-card__title'],
    ['a custom property', 'var(--cf-space-200)', 'var(--ab-space-200)'],
    ['a cascade layer', '@layer cf.elements', '@layer ab.elements'],
    ['a listener of an event', 'onCf-change={go}', 'onAb-change={go}'],
    ['the type of an element', 'as HTMLCfDatePickerElement', 'as HTMLAbDatePickerElement'],
    ['the prefix inside a longer word', 'incf-store', 'incf-store'],
    ['the prefix as a plain word', 'a cf of things', 'a cf of things'],
  ])('renames %s', (_what, from, to) => {
    expect(renamePrefix(from, 'cf', 'ab')).toBe(to);
  });

  it('gives the text back when the prefix is the same', () => {
    expect(renamePrefix('<cf-button>', 'cf', 'cf')).toBe('<cf-button>');
  });
});

describe('isRenamed', () => {
  it.each([
    ['a.ts', true],
    ['a.tsx', true],
    ['a.css', true],
    ['a.html', false],
    ['a.woff2', false],
  ])('%s: %s', (file, expected) => {
    expect(isRenamed(file)).toBe(expected);
  });
});
