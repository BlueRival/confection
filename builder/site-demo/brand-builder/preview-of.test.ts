// The previews of the brand builder: each is the theme that a build makes, in the names of the library that is on the page.
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { missingProperties } from '../../builders/prefix/in-built-names.ts';
import { STOCK_FOLDER } from '../../pipeline/stock-folder.ts';
import type { Brand } from './brand-file.ts';
import { valueAt, withValue } from './brand-file.ts';
import { NEW_BRAND, settled, sourceOf, withSource } from './color-source.ts';
import { COLOR_SOURCES } from './field-types.ts';
import type { Preview, PreviewResult } from './preview-of.ts';
import { previewsWith } from './preview-of.ts';
import { stockTextOf } from './stock-text.ts';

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
const problems = (result: PreviewResult) => ('problems' in result ? result.problems.map(({ path: setting }) => setting) : []);
const built = shown(previewOf({}));

const fontsWith = (place: string, family: string) => shown(previewOf(withValue(NEW_BRAND, place, family))).fonts;

describe('a preview', () => {
  it.each(themes)('of %s sets every custom property of the library on the page', (_name, brand) => {
    const { css, icons, families, palette } = shown(previewOf(brand));
    expect(missingProperties(css, built.css)).toEqual([]);
    expect(icons).toContain('.cf-icon-search ');
    expect(families.map(({ hex }) => hex)).toEqual(Array.from({ length: 8 }, () => expect.stringMatching(/^#[0-9A-F]{6}$/u)));
    expect(Object.entries(palette.light).filter(([name, hex]) => hex === '' && name !== 'accent')).toEqual([]);
  });

  it.each([
    ['#111111', 'charcoal'],
    ['#8A8A8A', 'silver'],
    ['#F4F4F4', 'pearl'],
    ['#C8102E', 'red'],
  ])('names the family of the main color %s %s', (color, name) => {
    const brand = withValue(NEW_BRAND, 'color.seeds.keys', [{ hex: color }]);
    expect(shown(previewOf(brand)).families[0]?.name).toBe(name);
  });

  it('names the fonts of the brand, chosen or not', () => {
    expect(fontsWith('type.headings.family', 'Aleo').headings).toBe('Aleo');
    expect(fontsWith('type.body.family', 'Inter').body).toBe('Inter');
    expect(Object.values(built.fonts)).not.toContain('');
  });

  it('shows the colors that the brand states', () => {
    const material = themes.find(([name]) => name === 'material')?.[1] ?? {};
    expect(shown(previewOf(material)).palette.light).toMatchObject(valueAt(material, 'color.palette.light') as object);
  });

  it.each(themes)('of %s lists each color once, and the primary brand color first', (_name, brand) => {
    const { colors } = shown(previewOf(brand));
    for (const { main, used, others } of [colors.light, colors.dark]) {
      const codes = [...main, ...used, ...others].map(({ hex }) => hex);
      expect(new Set(codes).size).toBe(codes.length);
      expect(main[0]?.uses[0]).toBe('Main brand color');
      expect(main.length).toBeGreaterThanOrEqual(4);
      expect(main.length).toBeLessThanOrEqual(6);
      expect([...main, ...used].every(({ uses }) => uses.length > 0)).toBe(true);
    }
  });

  it('has the names of the library whatever prefix the brand gives', () => {
    expect(shown(previewOf({ prefix: 'acme' })).css).toBe(built.css);
  });

  it('says which setting is wrong, also when only the engines see it', () => {
    expect(problems(previewOf(withValue(NEW_BRAND, 'color.seeds.keys.0.hex', 'red')))).toEqual(['color.seeds.keys.0.hex']);
    expect(problems(previewOf(withValue(NEW_BRAND, 'type.body.family', 'Comic')))).toEqual(['type.body.family']);
  });

  it('takes its colors from a logo', () => {
    const brand = withSource(NEW_BRAND, 'logo', { primary: '#2557D6', families: [] });
    expect(problems(previewOf(brand))).toEqual(['color.seeds.logo']);
    expect(shown(previewOf(brand, () => [{ hex: '#AA2233', share: 1 }])).palette.light['primary']).toBe('#AA2233');
  });
});

describe('the way that a brand gives its colors', () => {
  const { families, palette } = shown(previewOf(NEW_BRAND));
  const colors = { primary: palette.light['primary'] ?? '', families };

  it.each(COLOR_SOURCES)('changes to %s and keeps the main color', (source) => {
    const changed = withSource(NEW_BRAND, source, colors);
    expect(sourceOf(changed)).toBe(source);
    expect(shown(previewOf(changed, () => [{ hex: colors.primary, share: 1 }])).palette.light['primary']).toBe(colors.primary);
    expect(sourceOf(withSource(changed, 'keys', colors))).toBe('keys');
  });

  it('keeps the exact colors that the brand states', () => {
    const stated = withValue(NEW_BRAND, 'color.palette.light.primary', '#112233');
    expect(valueAt(withSource(stated, 'exact', colors), 'color')).toEqual({ palette: { light: { primary: '#112233' } } });
  });
});

const made = (harmony: string, side?: string) =>
  shown(
    previewOf(
      settled({ color: { seeds: { from: 'keys', keys: [{ hex: '#0B2545' }] }, harmony, ...(side === undefined ? {} : { harmonySide: side }) } }),
    ),
  );

describe('a second color that is made up', () => {
  it('is shown beside the main one, and the buttons use it', () => {
    const { strips, palette, ways } = made('complementary');
    expect(strips.second).toHaveLength(2);
    expect(strips.second[0]).toBe('#0B2545');
    expect(palette.light['accent']).toMatch(/^#[0-9A-F]{6}$/u);
    expect(ways['complementary']?.map(({ hex }) => hex)).toEqual([strips.second[1]]);
  });

  it('is one of two when the two ways around the color wheel differ', () => {
    const [clockwise, counterclockwise] = made('triadic').ways['triadic'] ?? [];
    expect(made('triadic', 'clockwise').strips.second[1]).toBe(clockwise?.hex);
    expect(made('triadic', 'counterclockwise').strips.second[1]).toBe(counterclockwise?.hex);
    expect(clockwise?.name).not.toBe(counterclockwise?.name);
  });

  it('is not there when the brand asks for none, and the shades of the brand are', () => {
    const { strips } = shown(previewOf(NEW_BRAND));
    expect(strips.second).toEqual([]);
    expect([strips.main.length, strips.grays.length]).toEqual([11, 11]);
  });
});

describe('a brand file with one setting', () => {
  it('gets what that setting needs beside it', () => {
    expect(problems(previewOf(settled({ type: { iconStyle: 'round' }, color: { blend: 'none', palette: { light: { page: '#FFFFFF' } } } })))).toEqual(
      [],
    );
    expect(problems(previewOf(settled({ type: { body: { family: 'Inter' } } })))).toEqual([]);
    expect(settled({})).toHaveProperty('color.seeds');
  });

  it('keeps the gray family of a list of families in step with its name', () => {
    const brand = withSource(NEW_BRAND, 'families', { primary: '#2557D6', families: Array.from('abcdefgh', (name) => ({ name, hex: '#2557D6' })) });
    const renamed = settled(withValue(withValue(brand, 'color.families.7.name', 'stone'), 'color.families.0.name', 'sea'));
    expect(valueAt(renamed, 'color.neutral')).toEqual({ name: 'stone', tint: 'low', hueFrom: 'sea' });
    expect(valueAt(settled(withValue(renamed, 'color.neutral.hueFrom', 'b')), 'color.neutral.hueFrom')).toBe('b');
  });

  it('stays as it is when nothing is missing', () => {
    expect(themes.map(([, brand]) => settled(brand))).toEqual(themes.map(([, brand]) => brand));
  });
});
