// The previews of the brand builder: each is the theme that a build makes, in the names of the library that is on the page.
// Every choice of the form is given to the build here, so that none of them makes a brand file that the build refuses.
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { missingProperties } from '../../builders/prefix/in-built-names.ts';
import { PALETTE_COLORS } from '../../config/names.ts';
import { STOCK_FOLDER } from '../../pipeline/stock-folder.ts';
import type { Brand } from './brand-file.ts';
import { textAt, valueAt, withValue } from './brand-file.ts';
import { FONT_USES, fontGroups, fontsOf, withFont } from './fonts.ts';
import type { FontUse } from './fonts.ts';
import { madeColors, madeWith } from './made-colors.ts';
import type { Mode } from './made-colors.ts';
import { NEW_BRAND } from './new-brand.ts';
import type { Preview, PreviewResult } from './preview-of.ts';
import { previewsWith } from './preview-of.ts';
import { SHAPES } from './shapes.ts';
import { stockTextOf } from './stock-text.ts';
import { MOST_COLORS, withColor, withColorAt, withColorMoved, withColors, withNextColor, withoutColor } from './your-colors.ts';

const ROOT = path.resolve(import.meta.dirname, '..', '..', '..');
const BRANDS = path.join(ROOT, 'site', 'pages', 'overview', 'public', 'brands');
const themes = fs
  .readdirSync(BRANDS)
  .map((file) => [path.basename(file, '.json'), JSON.parse(fs.readFileSync(path.join(BRANDS, file), 'utf8')) as Brand] as const);

const previewOf = previewsWith(stockTextOf(STOCK_FOLDER, path.join(ROOT, 'src', 'components', 'content', 'code-block', 'code-block.css')));
const shown = (result: PreviewResult): Preview => {
  if ('problems' in result) {
    throw new Error(JSON.stringify(result.problems));
  }
  return result.preview;
};
const problems = (result: PreviewResult): readonly string[] => ('problems' in result ? result.problems.map(({ path: setting }) => setting) : []);
const built = shown(previewOf({}));
const withMade = madeWith((brand, mode) => shown(previewOf(brand)).palette[mode], {});
const fresh = shown(previewOf(NEW_BRAND));

const MODES: readonly Mode[] = ['light', 'dark'];
const fonts = fontsOf(fs.readFileSync(path.join(STOCK_FOLDER, 'fonts.json'), 'utf8'));
const offered = (use: FontUse): readonly string[] => fontGroups(fonts, use).flatMap(({ options }) => options.map(({ value }) => value));
const at = (list: readonly string[], index: number): string => list[index % list.length] ?? '';

/** A color for each setting of the palette that differs from the one confection makes, so that a test sees that it is used. */
const OWN = Object.fromEntries(PALETTE_COLORS.map((name, index) => [name, `#${(0x102030 + index * 0x0b0d11).toString(16).toUpperCase()}`]));
const withAllMade = (brand: Brand): Brand =>
  MODES.flatMap((mode) => PALETTE_COLORS.map((name) => ({ mode, name }))).reduce((held, place) => withMade(held, place, OWN[place.name]), brand);

/** The brand file after every kind of choice of the form: one more color as the main one, other fonts, other shapes, and every color set by hand. */
function afterTheForm(brand: Brand, { fonts: families }: Preview): Brand {
  const colored = withColorMoved(withNextColor(brand), 1, 0);
  const lettered = FONT_USES.reduce((held, use) => withFont(held, [use, at(offered(use), 3)], families), colored);
  const shaped = SHAPES.reduce((held, { path: setting, choices, number }) => {
    const value = choices.at(-1)?.value ?? '';
    return withValue(held, setting, number ? Number(value) : value);
  }, lettered);
  return withAllMade(shaped);
}

describe('a preview', () => {
  it.each(themes)('of %s sets every custom property of the library on the page', (_name, brand) => {
    const { css, icons, palette } = shown(previewOf(brand));
    expect(missingProperties(css, built.css)).toEqual([]);
    expect(icons).toContain('.cf-icon-search ');
    expect(Object.entries(palette.light).filter(([name, hex]) => hex === '' && name !== 'accent')).toEqual([]);
  });

  it('names the fonts of the brand, chosen or not', () => {
    expect(shown(previewOf(withValue(NEW_BRAND, 'type.headings.family', 'Aleo'))).fonts.headings).toBe('Aleo');
    expect(shown(previewOf(withValue(NEW_BRAND, 'type.body.family', 'Inter'))).fonts.body).toBe('Inter');
    expect(Object.values(built.fonts)).not.toContain('');
  });

  it.each(themes)('shows the colors that the theme %s states, each as it is stated, in both modes', (_name, brand) => {
    const { palette } = shown(previewOf(brand));
    const differing = MODES.flatMap((mode) =>
      PALETTE_COLORS.map((name) => ({
        mode,
        name,
        stated: textAt(brand, `color.palette.${mode}.${name}`).toUpperCase(),
        shown: palette[mode][name],
      })),
    ).filter((one) => one.stated !== '' && one.stated !== one.shown);
    expect(differing).toEqual([]);
  });

  it('has accent buttons in a stated accent color that is nearly gray, and makes one for the mode that states none', () => {
    const { light, dark } = shown(previewOf({ color: { palette: { light: { accent: '#625B71' } } } })).palette;
    expect(light['accent']).toBe('#625B71');
    expect(dark['accent']).toMatch(/^#[0-9A-F]{6}$/u);
  });

  it('has a color for every setting of the palette, in both modes', () => {
    for (const mode of MODES) {
      expect(Object.keys(fresh.palette[mode])).toEqual([...PALETTE_COLORS]);
      expect(Object.values(fresh.palette[mode]).filter((hex) => !/^#[0-9A-F]{6}$/u.test(hex))).toEqual(['']);
    }
    expect(fresh.palette.light['accent']).toBe('');
  });

  // The hue of a gray is not defined. Read as red, it made the grays of the pages pink.
  it.each(['#FFFFFF', '#808080', '#000000'])('has plain grays for the main color %s, which has no hue', (main) => {
    const { light, dark } = shown(previewOf(withColorAt(NEW_BRAND, 0, main))).palette;
    const grays = ['page', 'surface', 'raised', 'quiet', 'text', 'mutedText', 'line', 'outline'].flatMap((name) => [light[name], dark[name]]);
    expect(grays.filter((hex) => hex === undefined || new Set([hex.slice(1, 3), hex.slice(3, 5), hex.slice(5, 7)]).size !== 1)).toEqual([]);
  });

  it('says what the pages use each color of the brand for', () => {
    const colors = ['#D32F2F', '#7C3AED', '#808080', '#2E7D32'].reduce((brand, hex) => withColor(brand, hex), withColorAt(NEW_BRAND, 0, '#2557D6'));
    expect(shown(previewOf(colors)).keyUses).toEqual(['primary', 'accent', 'visited', 'no-hue', 'success']);
    expect(fresh.keyUses).toEqual(['primary']);
  });

  // Before, a purple, a second blue and a pink beside a purple had no use that a sample shows, and the samples stopped following the color.
  it.each(['#7A00CC', '#0A84FF', '#D81B60', '#F2A33A'])('uses the second color %s for the accent, which follows it', (hex) => {
    const blue = withColorAt(NEW_BRAND, 0, '#2557D6');
    const { palette, keyUses } = shown(previewOf(withColor(blue, hex)));
    expect(keyUses).toEqual(['primary', 'accent']);
    expect(palette.light['accent']).not.toBe(shown(previewOf(blue)).palette.light['accent']);
  });

  it('counts only the colors of the brand, not those that its palette adds for a meaning', () => {
    const material = themes.find(([name]) => name === 'material')?.[1] ?? {};
    expect(shown(previewOf(material)).keyUses).toEqual([]);
    const stated = withValue(withColor(withColorAt(NEW_BRAND, 0, '#2557D6'), '#F2A33A'), 'color.palette.light.error', '#C4001A');
    expect(shown(previewOf(stated)).keyUses).toEqual(['primary', 'accent']);
  });

  it('has the names of the library whatever prefix the brand gives', () => {
    expect(shown(previewOf({ prefix: 'acme' })).css).toBe(built.css);
  });

  it('says which setting is wrong, also when only the engines see it', () => {
    expect(problems(previewOf(withValue(NEW_BRAND, 'color.seeds.keys.0.hex', 'red')))).toEqual(['color.seeds.keys.0.hex']);
    expect(problems(previewOf(withValue(NEW_BRAND, 'type.body.family', 'Comic')))).toEqual(['type.body.family']);
  });

  it('takes its colors from a logo when the brand file says so', () => {
    const brand = withValue(NEW_BRAND, 'color.seeds', { from: 'logo', logo: 'logo.svg' });
    expect(problems(previewOf(brand))).toEqual(['color.seeds.logo']);
    expect(shown(previewOf(brand, () => [{ hex: '#AA2233', share: 1 }])).palette.light['primary']).toBe('#AA2233');
  });
});

/** The warnings that the builder shows for a brand file that the visitor has not changed. */
const warningsOf = (brand: Brand): readonly string[] =>
  MODES.flatMap((mode) => madeColors({ brand, began: brand }, mode, shown(previewOf(brand)).palette[mode]).flatMap(({ clash }) => clash ?? []));

describe('the warnings of the builder for a theme as it is', () => {
  it.each(themes)('%s: none is about a fill that the theme leaves to confection', (_name, brand) => {
    const made = PALETTE_COLORS.filter((name) => ['accent', 'success', 'warning', 'error', 'info'].includes(name)).filter((name) =>
      MODES.every((mode) => valueAt(brand, `color.palette.${mode}.${name}`) === undefined),
    );
    const text = warningsOf(brand).join(' ').toLowerCase();
    expect(made.filter((name) => text.includes(`${name} messages`) || text.includes(`${name} buttons`))).toEqual([]);
  });

  it('are none for a white page that a brand file states with nothing else', () => {
    expect(warningsOf({ color: { palette: { light: { page: '#FFFFFF' } } } })).toEqual([]);
  });
});

describe('every choice of the form gives a brand file that the build accepts', () => {
  const lists = FONT_USES.map(offered);

  it('has 21 fonts for headings, 16 for text and 5 for code', () => {
    expect(lists.map(({ length }) => length)).toEqual([21, 16, 5]);
  });

  it.each(lists[0] ?? [])('the font %s for headings, with a font of each other list', (font) => {
    const round = lists[0]?.indexOf(font) ?? 0;
    const brand = FONT_USES.reduce((held, use, index) => withFont(held, [use, at(lists[index] ?? [], round)], fresh.fonts), NEW_BRAND);
    expect(shown(previewOf(brand)).fonts).toEqual(valueAtFonts(brand));
  });

  it('a font in a brand file that names no font', () => {
    const brand = withFont({ name: 'Lake' }, ['headings', 'Aleo'], built.fonts);
    expect(shown(previewOf(brand)).fonts).toEqual({ ...built.fonts, headings: 'Aleo' });
  });

  it.each(SHAPES)('each choice of $label, and each draws the library differently', ({ path: setting, choices, number }) => {
    const sheets = choices.map(({ value }) => shown(previewOf(withValue(NEW_BRAND, setting, number ? Number(value) : value))).css);
    expect(new Set(sheets).size).toBe(choices.length);
  });

  it('as many colors as the form allows, a new main color, a changed one and one fewer', () => {
    const full = Array.from({ length: MOST_COLORS - 1 }).reduce<Brand>((held) => withNextColor(held), NEW_BRAND);
    expect(valueAt(full, 'color.seeds.keys')).toHaveLength(MOST_COLORS);
    expect(shown(previewOf(full)).palette.light['accent']).toMatch(/^#[0-9A-F]{6}$/u);
    const moved = withColorMoved(full, MOST_COLORS - 1, 0);
    expect(shown(previewOf(moved)).palette.light['primary']).not.toBe(fresh.palette.light['primary']);
    expect(problems(previewOf(withoutColor(withColorAt(moved, 2, '#101010'), 0)))).toEqual([]);
  });

  it('the colors of a logo, as the colors of the brand', () => {
    expect(problems(previewOf(withColors(NEW_BRAND, ['#0b5fa5', '#F2A33A', '#FFFFFF'])))).toEqual([]);
  });

  it('every color set by hand, in both modes at once, and the preview uses each exactly', () => {
    const { palette } = shown(previewOf(withAllMade(NEW_BRAND)));
    expect(palette).toEqual({ light: OWN, dark: OWN });
  });

  it.each(PALETTE_COLORS)('the color %s set by hand alone', (name) => {
    const brand = withMade(NEW_BRAND, { mode: 'light', name }, OWN[name]);
    expect(shown(previewOf(brand)).palette.light[name]).toBe(OWN[name]);
    expect(shown(previewOf(withMade(brand, { mode: 'light', name }, undefined))).palette.light).toEqual(fresh.palette.light);
  });

  it.each(themes)('all kinds of choices on the theme %s', (_name, brand) => {
    expect(problems(previewOf(afterTheForm(brand, shown(previewOf(brand)))))).toEqual([]);
  });
});

function valueAtFonts(brand: Brand): Readonly<Record<FontUse, string>> {
  const family = (use: FontUse): string => textAt(brand, `type.${use}.family`);
  return { headings: family('headings'), body: family('body'), plain: family('plain') };
}
