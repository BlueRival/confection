import { converter } from 'culori';
import { describe, expect, it } from 'vitest';
import { contrast, hexToRgb, luminanceRgb } from './color.ts';
import { GRADES, TARGET_Y, TOLERANCE, colorRamp, neutralRamp } from './ramps.ts';
import type { Grade, RampStyle } from './ramps.ts';
import { HUE_DRIFTS, RAMP_CHROMAS } from '../../config/names.ts';

// The ramp of #2557D6 before the other styles were built.
const BELL = {
  5: '#EBF1FF',
  10: '#D8E5FF',
  20: '#A9C6FF',
  30: '#82A9FB',
  40: '#5B8AF3',
  50: '#3B6EE8',
  60: '#2152D1',
  70: '#123AA7',
  80: '#0F2B71',
  90: '#0B1B3F',
  95: '#071129',
};
const PLAIN: RampStyle = { chroma: 'bell', hueDrift: 'none' };
const STYLES: readonly RampStyle[] = RAMP_CHROMAS.flatMap((chroma) => HUE_DRIFTS.map((hueDrift) => ({ chroma, hueDrift })));
type Ramp = ReturnType<typeof colorRamp>;

// The grades whose luminance is further from its target than the tolerance.
const missed = (ramp: Ramp): number[] =>
  GRADES.filter((grade) => Math.abs(luminanceRgb(hexToRgb(ramp[grade])) - TARGET_Y[grade]) > TOLERANCE * TARGET_Y[grade]);

const toOklch = converter('oklch');
const oklch = (hex: string): { readonly c: number; readonly h: number } => {
  const [r, g, b] = hexToRgb(hex);
  const { c, h } = toOklch({ mode: 'rgb', r: r / 255, g: g / 255, b: b / 255 });
  return { c, h: h ?? 0 };
};
const chromaAt = (ramp: Ramp, grade: Grade): number => oklch(ramp[grade]).c;
const hueAt = (ramp: Ramp, grade: Grade): number => oklch(ramp[grade]).h;

describe('a ramp', () => {
  // The solved color of one dark grade of each of these misses its target when it is rounded to whole bytes.
  it.each(['#BD814E', '#BD815D', '#12D74A'])('of the color %s has the luminance of every grade', (anchor) => {
    expect(missed(colorRamp(anchor, PLAIN))).toEqual([]);
  });
  it.each(['#682C1A', '#BD8171'])('of grays with the hue of %s has the luminance of every grade', (hue) => {
    expect(missed(neutralRamp(hue, 'low'))).toEqual([]);
    expect(missed(neutralRamp(hue, 'medium'))).toEqual([]);
  });
});

const isPlain = (hex: string): boolean => new Set(hexToRgb(hex)).size === 1;

describe('the grays of a color without a hue', () => {
  // The hue of a gray is not defined, and read as a number it is 0, which is red: the grays came out pink.
  it.each(['#FFFFFF', '#808080', '#000000', '#7F8081'])('are plain grays for %s, whatever the tint', (hue) => {
    for (const tint of ['none', 'low', 'medium'] as const) {
      expect(Object.values(neutralRamp(hue, tint)).filter((hex) => !isPlain(hex))).toEqual([]);
    }
  });
  it('are the grays that no tint gives', () => {
    expect(neutralRamp('#808080', 'medium')).toEqual(neutralRamp('#2557D6', 'none'));
  });
  // The grays of the two phone systems and the page of a cream brand: little color, and a hue that people see.
  it.each(['#F2F2F7', '#1A1B20', '#F8F5EE'])('keep the tint of the near gray %s', (hue) => {
    expect(Object.values(neutralRamp(hue, 'low')).some((hex) => !isPlain(hex))).toBe(true);
  });
  it('keep the tint of a color that has a hue', () => {
    expect(Object.values(neutralRamp('#2557D6', 'low')).some((hex) => !isPlain(hex))).toBe(true);
    expect(hueAt(neutralRamp('#2557D6', 'medium'), 50)).toBeCloseTo(oklch('#2557D6').h, -1);
  });
});

describe('a ramp in each style', () => {
  // The corners of the color cube, the ends of gray, and ordinary brand colors: the hues and chromas that reach furthest out of sRGB.
  const ANCHORS = [
    '#FF0000',
    '#FFFF00',
    '#00FF00',
    '#00FFFF',
    '#0000FF',
    '#FF00FF',
    '#000000',
    '#FFFFFF',
    '#0B2545',
    '#B8860B',
    '#D7263D',
    '#5B3DF5',
  ];

  it.each(STYLES)('$chroma with $hueDrift has the luminance of every grade', (style) => {
    expect(ANCHORS.filter((anchor) => missed(colorRamp(anchor, style)).length > 0)).toEqual([]);
  });

  it.each(STYLES)('$chroma with $hueDrift keeps white text readable from grade 50 on', (style) => {
    const dark = GRADES.filter((grade) => grade >= 50);
    const unreadable = ANCHORS.filter((anchor) => dark.some((grade) => contrast('#FFFFFF', colorRamp(anchor, style)[grade]) < 4.5));
    expect(unreadable).toEqual([]);
  });

  it.each(STYLES)('$chroma with $hueDrift keeps a gray gray', (style) => {
    expect(colorRamp('#808080', style)).toEqual(colorRamp('#808080', PLAIN));
  });
});

describe('the chroma of a ramp', () => {
  const ANCHOR = '#5F7FA8';
  const of = (chroma: RampStyle['chroma']): Ramp => colorRamp(ANCHOR, { ...PLAIN, chroma });

  it('bell with no drift gives the colors it always gave', () => {
    expect(colorRamp('#2557D6', PLAIN)).toEqual(BELL);
  });

  it('is the same at every grade that can hold it when even', () => {
    const even = of('even');
    for (const grade of [20, 30, 40, 50, 60, 70] as const) {
      expect(chromaAt(even, grade)).toBeCloseTo(oklch(ANCHOR).c, 2);
    }
  });

  it.each([20, 40, 50, 70] as const)('at grade %s is lowest when muted, then bell, then vivid', (grade) => {
    const [muted, bell, vivid] = [of('muted'), of('bell'), of('vivid')].map((ramp) => chromaAt(ramp, grade));
    expect(muted).toBeLessThan(bell ?? 0);
    expect(bell).toBeLessThan(vivid ?? 0);
  });
});

const natural = (anchor: string): Ramp => colorRamp(anchor, { ...PLAIN, hueDrift: 'natural' });

describe('the natural hue drift', () => {
  it.each([
    ['a blue turns to cyan as it gets lighter', '#2F6FDB', 10, -1],
    ['a red turns to orange as it gets lighter', '#D7463D', 10, 1],
    ['an orange turns to red as it gets darker', '#D9822B', 80, -1],
    ['a green turns to cyan as it gets darker', '#2E9E4F', 80, 1],
  ] as const)('%s', (_what, anchor, grade, direction) => {
    const turned = (hueAt(natural(anchor), grade) - hueAt(colorRamp(anchor, PLAIN), grade)) * direction;
    expect(turned).toBeGreaterThan(3);
    expect(turned).toBeLessThan(20);
  });

  it('leaves the grade of the anchor as it is', () => {
    expect(natural('#2557D6')[60]).toBe(colorRamp('#2557D6', PLAIN)[60]);
  });
});
