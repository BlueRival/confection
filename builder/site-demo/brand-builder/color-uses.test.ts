import { describe, expect, it } from 'vitest';
import { KEY_USES } from '../../lib/engines/derive.ts';
import { useLine } from './color-uses.ts';

describe('the line under a color of the visitor', () => {
  it('says for the main color that buttons and links use it', () => {
    expect(useLine('primary')).toBe('Buttons and links use it.');
  });

  it.each(KEY_USES)('is one short sentence in plain letters for the use %s', (use) => {
    expect(useLine(use)).toMatch(/^[A-Z][\x20-\x7E]{10,88}\.$/u);
  });

  it('differs for every use, so a visitor can tell them apart', () => {
    expect(new Set(KEY_USES.map((use) => useLine(use))).size).toBe(KEY_USES.length);
  });

  it('names what a visitor sees on a page for each use with a meaning', () => {
    expect(useLine('accent')).toContain('"Accent button"');
    expect(useLine('error')).toMatch(/error/iu);
    expect(useLine('warning')).toMatch(/warning/iu);
    expect(useLine('visited')).toMatch(/links/iu);
  });

  it('says of a color without a use that the samples do not change, and why', () => {
    expect(useLine('unused')).toMatch(/samples stay the same.*colors above/u);
    expect(useLine('no-hue')).toMatch(/Gray, black or white.*main color/u);
  });

  it('is empty when the build does not say what a color is used for', () => {
    expect(useLine(undefined)).toBe('');
  });
});
