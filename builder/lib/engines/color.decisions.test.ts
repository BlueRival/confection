import { describe, expect, it } from 'vitest';
import type { JsonValue } from '../../pipeline/schemas.ts';
import { make, build, NAVY, MID, valuesOf, descriptionOf } from '../../fixtures/semantic-colors.ts';
import type { Result } from '../../fixtures/semantic-colors.ts';

const BRAND_PATHS = ['color.text.brand', 'color.border.brand', 'color.background.brand'];
const YELLOW = (hex: string) => ({ name: 'yellow', hex });
const PINK = (hex: string) => ({ name: 'pink', hex });
const WARNING_PATHS = ['color.action.warning.background', 'color.status.warning.solid'];

describe('the brand text and the brand fill of the primary family', () => {
  it('fall back to ramp grades 60 and 70 and say so when the brand has no color of the primary family', () => {
    const result = build(make([{ name: 'other', hex: '#0A2A66' }]));
    expect(valuesOf(result, 'light', BRAND_PATHS)).toEqual({
      'color.text.brand': '{color.blue.60}',
      'color.border.brand': '{color.blue.60}',
      'color.background.brand': '{color.blue.70}',
    });
    expect(result.notes).toEqual([
      'The brand has no color named blue, so color.text.brand and color.border.brand use {color.blue.60}.',
      'The brand has no color named blue, so color.background.brand uses {color.blue.70}.',
      'The brand has no color named yellow, so warning fills use {color.yellow.20}.',
    ]);
  });

  it('use the brand color itself when it reaches 4.5:1 on the light surfaces and carries text in both themes', () => {
    const result = build(make([NAVY]));
    expect(valuesOf(result, 'light', BRAND_PATHS)).toEqual({
      'color.text.brand': '{color.brand.blue}',
      'color.border.brand': '{color.brand.blue}',
      'color.background.brand': '{color.brand.blue}',
    });
    expect(result.notes).toEqual(['The brand has no color named yellow, so warning fills use {color.yellow.20}.']);
  });

  it('fall back to ramp grades and report the ratios when the brand color is a mid gray', () => {
    const result = build(make([MID]));
    expect(valuesOf(result, 'light', BRAND_PATHS)).toEqual({
      'color.text.brand': '{color.blue.60}',
      'color.border.brand': '{color.blue.60}',
      'color.background.brand': '{color.blue.70}',
    });
    expect(result.notes).toEqual([
      'color.brand.blue has 3.80:1 against the light surfaces, below 4.5:1. color.text.brand and color.border.brand use {color.blue.60} instead.',
      'Neither white nor the dark neutral reaches 4.5:1 on color.brand.blue (best 4.29:1). color.background.brand uses {color.blue.70} instead.',
      'The brand has no color named yellow, so warning fills use {color.yellow.20}.',
      'color.brand.blue cannot fill a solid primary action: its text is not readable in every state, or the action does not show on the page. {color.blue.60} fills it instead.',
    ]);
  });
});

describe('the brand fill of the primary family on an ink surface', () => {
  it('fill the brand surface with ink, not the primary color, when the brand states an ink', () => {
    const result = build(make([NAVY, { name: 'ink', hex: '#101820' }]));
    expect(valuesOf(result, 'light', ['color.background.brand'])).toEqual({ 'color.background.brand': '{color.brand.ink}' });
    expect(valuesOf(result, 'dark', ['color.background.brand'])).toEqual({ 'color.background.brand': '{color.brand.ink}' });
  });
});

const tintOf = (hex: string) => {
  const result = build(make([{ name: 'blue', hex }]));
  return [...new Set((['light', 'dark'] as const).map((mode) => valuesOf(result, mode, ['color.state.on-brand'])['color.state.on-brand']))];
};

describe('the color that tints an item on the brand background', () => {
  it('is the color of the text when the text stays at 4.5:1 on a pressed item, so the tint shows on a brand that is nearly black', () => {
    expect(tintOf('#0A0A0A')).toEqual(['{color.white}']);
    expect(tintOf('#FFE600')).toEqual(['{color.black}']);
  });

  it('is the opposite of the text when a tint of the text color would take the text below 4.5:1', () => {
    expect(tintOf('#D7263D')).toEqual(['{color.black}']);
    expect(tintOf('#FF5A36')).toEqual(['{color.white}']);
  });
});

const inkSurface = (
  brand: readonly { name: string; hex: string; label?: string }[],
  extra: Record<string, JsonValue>,
  top: Record<string, JsonValue> = {},
) => descriptionOf(build(make(brand, extra, top)), 'light', 'color.background.brand');

describe('the ink label in the description of the brand surface', () => {
  it('is the label of the brand color named ink', () => {
    expect(inkSurface([NAVY, { name: 'ink', hex: '#101820', label: 'Deep Ink' }], {}, { name: 'Orbit' })).toBe(
      'Background of brand surfaces such as the header and the footer, which is Deep Ink in both themes.',
    );
  });

  it('is the brand name and ink when the brand color named ink has no label', () => {
    expect(inkSurface([NAVY, { name: 'ink', hex: '#101820' }], {}, { name: 'Orbit' })).toBe(
      'Background of brand surfaces such as the header and the footer, which is Orbit ink in both themes.',
    );
  });

  it('is brand ink when the brand has no name and the ink is set by color.ink', () => {
    expect(inkSurface([NAVY], { ink: '#101820' })).toBe(
      'Background of brand surfaces such as the header and the footer, which is brand ink in both themes.',
    );
  });
});

describe('the warning fill', () => {
  it('is the brand color of the warning family when text reaches 4.5:1 on it and on its hover and pressed grades', () => {
    const result = build(make([NAVY, YELLOW('#F2C94C')]));
    expect(valuesOf(result, 'light', WARNING_PATHS)).toEqual({
      'color.action.warning.background': '{color.brand.yellow}',
      'color.status.warning.solid': '{color.brand.yellow}',
    });
    expect(result.notes).toEqual([]);
  });

  it('is ramp grade 20 and says so when text cannot reach 4.5:1 on the brand color or its states', () => {
    const result = build(make([NAVY, YELLOW('#8A7A00')]));
    expect(valuesOf(result, 'light', WARNING_PATHS)).toEqual({
      'color.action.warning.background': '{color.yellow.20}',
      'color.status.warning.solid': '{color.yellow.20}',
    });
    expect(result.notes).toEqual([
      'Text on color.brand.yellow and its hover and pressed grades reaches only 3.92:1, below 4.5:1. Warning fills use {color.yellow.20} instead.',
    ]);
  });
});

const accent = (brand: readonly { name: string; hex: string }[]) => valuesOf(build(make(brand)), 'light', ['color.action.accent.background']);

describe('the accent fill', () => {
  it('is the brand color of the accent family when one text color reaches 4.5:1 on it and on its states', () => {
    expect(accent([NAVY, PINK('#9E1F55')])).toEqual({ 'color.action.accent.background': '{color.brand.pink}' });
  });

  it('is ramp grade 60 when no text color reaches 4.5:1 on the brand color of the accent family', () => {
    expect(accent([NAVY, PINK('#7A7A7A')])).toEqual({ 'color.action.accent.background': '{color.pink.60}' });
  });

  it('does not exist when the brand has no color of the accent family', () => {
    expect(accent([NAVY])).toEqual({ 'color.action.accent.background': undefined });
  });
});

const primary = (brand: readonly { name: string; hex: string }[], action: 'solid' | 'gradient') =>
  build(make(brand, { blend: action === 'gradient' ? 'gradient' : 'none' }));

describe('the primary action', () => {
  const FILL = ['color.action.primary.background', 'color.action.primary.background-hover', 'color.action.primary.background-pressed'];
  const fillOf = (hex: string, mode: 'light' | 'dark') => Object.values(valuesOf(primary([{ name: 'blue', hex }], 'solid'), mode, FILL));

  it('is the brand color itself for a solid action, with no end color', () => {
    expect(valuesOf(primary([NAVY], 'solid'), 'light', ['color.action.primary.background', 'color.action.primary.background-end'])).toEqual({
      'color.action.primary.background': '{color.brand.blue}',
      'color.action.primary.background-end': undefined,
    });
  });

  it.each([
    {
      name: 'is the brand color with two lighter states when the brand is nearly black',
      hex: '#0A0A0A',
      mode: 'light',
      fill: ['{color.brand.blue}', '{color.blue.80}', '{color.blue.70}'],
    },
    {
      name: 'is the brand color with dark text when the brand is yellow',
      hex: '#FFE600',
      mode: 'light',
      fill: ['{color.brand.blue}', '{color.blue.20}', '{color.blue.30}'],
    },
    {
      name: 'is ramp grade 60 when no text can be read on the brand color',
      hex: '#7A7A7A',
      mode: 'light',
      fill: ['{color.blue.60}', '{color.blue.70}', '{color.blue.80}'],
    },
    {
      name: 'is ramp grade 60 when the brand color does not show on the white page',
      hex: '#FAFAFA',
      mode: 'light',
      fill: ['{color.blue.60}', '{color.blue.70}', '{color.blue.80}'],
    },
    {
      name: 'is the brand color in the dark theme too when it shows there',
      hex: '#FFE600',
      mode: 'dark',
      fill: ['{color.brand.blue}', '{color.blue.20}', '{color.blue.30}'],
    },
    {
      name: 'is ramp grade 30 in the dark theme when the brand color is too dark for it',
      hex: '#0A2A66',
      mode: 'dark',
      fill: ['{color.blue.30}', '{color.blue.20}', '{color.blue.40}'],
    },
  ] as const)('$name', ({ hex, mode, fill }) => {
    expect(fillOf(hex, mode)).toEqual(fill);
  });

  it('gives links, secondary actions, focus and checked controls the brand color where it can be read, and grade 60 where not', () => {
    const paths = ['color.text.link', 'color.action.secondary.text', 'color.border.focus', 'color.control.selected', 'color.state.selected-border'];
    const valueFor = (hex: string) => new Set(Object.values(valuesOf(primary([{ name: 'blue', hex }], 'solid'), 'light', paths)));
    expect(valueFor('#0A2A66')).toEqual(new Set(['{color.brand.blue}']));
    expect(valueFor('#FFE600')).toEqual(new Set(['{color.blue.60}']));
  });

  it('keeps the brand color on a checked control where it is strong enough for a shape and too weak for a link', () => {
    const paths = ['color.text.link', 'color.border.focus', 'color.control.selected', 'color.control.selected-hover'];
    expect(valuesOf(primary([{ name: 'blue', hex: '#D7263D' }], 'solid'), 'light', paths)).toEqual({
      'color.text.link': '{color.blue.60}',
      'color.border.focus': '{color.brand.blue}',
      'color.control.selected': '{color.brand.blue}',
      'color.control.selected-hover': '{color.blue.60}',
    });
  });

  it('has an end color too for a gradient action', () => {
    expect(valuesOf(primary([NAVY], 'gradient'), 'light', ['color.action.primary.background-end'])).toEqual({
      'color.action.primary.background-end': '{color.pink.60}',
    });
  });
});

/** The hex of each of these tokens, or its alias when it is one. */
const hexesOf = (result: Result, mode: 'light' | 'dark', paths: readonly string[]) =>
  Object.values(valuesOf(result, mode, paths)).map((value) => (typeof value === 'object' && 'hex' in value ? value.hex : value));

describe('the exact colors that a brand states', () => {
  const light = { page: '#FEF7FF', surface: '#FFFBFE', outline: '#79747E', primary: '#6750A4', onPrimary: '#FFFFFF', brand: '#F3EDF7' };
  const result = build(make([NAVY], { palette: { light } }));

  it('are the colors of every token that has their role', () => {
    expect(hexesOf(result, 'light', ['color.background.canvas', 'color.control.background', 'color.control.border'])).toEqual([
      light.page,
      light.surface,
      light.outline,
    ]);
    expect(hexesOf(result, 'light', ['color.action.primary.background', 'color.control.selected', 'color.text.link'])).toEqual(
      Array.from({ length: 3 }, () => light.primary),
    );
  });

  it('leave the other theme and the colors with another meaning as they are', () => {
    const without = build(make([NAVY]));
    expect(result.dark).toEqual(without.dark);
    const paths = ['color.status.success.solid', 'color.text.link-visited', 'color.dataviz.categorical.1'];
    expect(valuesOf(result, 'light', paths)).toEqual(valuesOf(without, 'light', paths));
  });

  it('decide the text and the tint on a brand surface', () => {
    expect(valuesOf(result, 'light', ['color.text.on-brand', 'color.state.on-brand'])).toEqual({
      'color.text.on-brand': '{color.slate.90}',
      'color.state.on-brand': '{color.black}',
    });
  });
});

describe('the text on a stated fill, for a brand whose own main button has less contrast than text needs', () => {
  const TEXTS = ['color.action.destructive.text', 'color.status.error.on-solid', 'color.status.success.on-solid'];
  const textsOf = (light: Record<string, string>) => hexesOf(build(make([NAVY], { palette: { light } })), 'light', TEXTS);

  it('is white on its bright red, as on its bright blue, and dark where white would reach less', () => {
    const texts = textsOf({ primary: '#0088FF', onPrimary: '#FFFFFF', error: '#FF383C', success: '#34C759' });
    expect(texts.slice(0, 2)).toEqual(['{color.white}', '{color.white}']);
    expect(texts[2]).not.toBe('{color.white}');
  });

  it('is the most readable one for a brand whose main button text can be read', () => {
    expect(textsOf({ primary: '#1976D2', onPrimary: '#FFFFFF', error: '#FF383C' })[1]).not.toBe('{color.white}');
  });
});
