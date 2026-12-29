import { describe, expect, it } from 'vitest';
import { contrast } from './color.ts';
import { statedColor } from './stated-colors.ts';

const from = { inks: ['#FFFFFF', '#101820'], alphas: { hover: 0.08, pressed: 0.12 } } as const;
const colorOf = (word: string, palette: Parameters<typeof statedColor>[1]['palette']) => statedColor(word, { ...from, palette });

describe('a color of the palette that the brand states', () => {
  it('is the color itself, and nothing when the brand does not state it', () => {
    expect(colorOf('page', { page: '#FEF7FF' })).toBe('#FEF7FF');
    expect(colorOf('surface', { page: '#FEF7FF' })).toBeUndefined();
  });

  it('is a little lighter under the pointer when its text is light and stays readable', () => {
    const hover = colorOf('primary.hover', { primary: '#6750A4' }) ?? '';
    const pressed = colorOf('primary.pressed', { primary: '#6750A4' }) ?? '';
    expect([hover, pressed]).toEqual(['#735EAB', '#7965AF']);
    expect(contrast(pressed, '#FFFFFF')).toBeGreaterThan(4.5);
  });

  it('is darker under the pointer when a lighter one would make its light text hard to read', () => {
    expect(contrast(colorOf('primary.hover', { primary: '#0088FF', onPrimary: '#FFFFFF' }) ?? '', '#FFFFFF')).toBeGreaterThan(
      contrast('#0088FF', '#FFFFFF'),
    );
  });

  it('takes the text that the brand states for it, and the more readable one otherwise', () => {
    expect(colorOf('primary.on', { primary: '#0088FF', onPrimary: '#FFFFFF' })).toBe('#FFFFFF');
    expect(colorOf('primary.on', { primary: '#0088FF' })).toBe('#101820');
  });

  it('takes white as its text for a brand that draws white on a main button of less contrast, and so gets darker under the pointer', () => {
    const bright = { primary: '#0088FF', onPrimary: '#FFFFFF', error: '#FF383C', success: '#34C759' };
    expect([colorOf('error.on', bright), colorOf('success.on', bright)]).toEqual(['#FFFFFF', '#101820']);
    expect(colorOf('error.on', { error: '#FF383C' })).toBe('#101820');
    const [hover, pressed] = [colorOf('error.hover', bright) ?? '', colorOf('error.pressed', bright) ?? ''];
    expect(contrast(hover, '#FFFFFF')).toBeGreaterThan(contrast('#FF383C', '#FFFFFF'));
    expect(contrast(pressed, '#FFFFFF')).toBeGreaterThan(contrast(hover, '#FFFFFF'));
  });

  it('is the color of links only where it can be read on every background that the brand states', () => {
    expect(colorOf('primary.text', { primary: '#6750A4', page: '#FEF7FF' })).toBe('#6750A4');
    expect(colorOf('primary.text', { primary: '#0088FF', page: '#F2F2F7' })).toBeUndefined();
    expect(colorOf('primary.text', { primary: '#6750A4', page: '#FFFFFF', quiet: '#808080' })).toBeUndefined();
  });

  it('turns a link under the pointer toward the color of the text beside it', () => {
    const hover = colorOf('primary.text-hover', { primary: '#6750A4', text: '#1D1B20' }) ?? '';
    expect(contrast(hover, '#FFFFFF')).toBeGreaterThan(contrast('#6750A4', '#FFFFFF'));
    expect(colorOf('primary.text-hover', { primary: '#6750A4' })).toBe('#6750A4');
    expect(colorOf('primary.text-hover', { primary: '#0088FF', page: '#FFFFFF' })).toBeUndefined();
  });

  it('refuses a word that names no color or no use of one', () => {
    expect(() => colorOf('paper', {})).toThrow('Unknown palette color in the semantic role table: paper');
    expect(() => colorOf('page.glow', { page: '#FFFFFF' })).toThrow('Unknown palette color in the semantic role table: page.glow');
  });
});
