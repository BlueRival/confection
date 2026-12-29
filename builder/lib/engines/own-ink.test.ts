import { describe, expect, it } from 'vitest';
import { contrast } from './color.ts';
import { ownInk } from './own-ink.ts';

const INKS = ['#FFFFFF', '#1C1C21'] as const;
// The main button of a brand that draws white on a bright blue: a contrast of 3.5.
const BRIGHT = { primary: '#0088FF', onPrimary: '#FFFFFF' };

describe('the text on a fill, for a brand whose own main button has less contrast than text needs', () => {
  it('is on the side of the text of the main button, where it reaches the contrast of that button', () => {
    expect(contrast('#FFFFFF', '#FF383C')).toBeGreaterThan(contrast(BRIGHT.onPrimary, BRIGHT.primary));
    expect(ownInk(BRIGHT, INKS, ['#FF383C'])).toBe('light');
    // A brand that draws brown on orange, with a contrast under 4.5, takes the dark ink on its yellow.
    const brown = { primary: '#F2A33A', onPrimary: '#7A4B00' };
    expect(contrast(brown.onPrimary, brown.primary)).toBeLessThan(4.5);
    expect(ownInk(brown, INKS, ['#FFD400'])).toBe('dark');
  });

  it('is left to the most readable ink where that side reaches less than the main button does', () => {
    expect(ownInk(BRIGHT, INKS, ['#34C759'])).toBeUndefined();
    expect(ownInk(BRIGHT, INKS, ['#FF383C', '#FF9A9C'])).toBeUndefined();
  });

  it.each([
    ['states a main button that text can be read on', { primary: '#1976D2', onPrimary: '#FFFFFF' }],
    ['states no text for its main button', { primary: '#0088FF' }],
    ['states no main button', { onPrimary: '#FFFFFF' }],
    ['states no color', {}],
  ])('is left to the most readable ink for a brand that %s', (_what, palette) => {
    expect(ownInk(palette, INKS, ['#FF383C'])).toBeUndefined();
  });

  it('is left to the most readable ink when there is no fill to read it on', () => {
    expect(ownInk(BRIGHT, INKS, [])).toBeUndefined();
  });
});
