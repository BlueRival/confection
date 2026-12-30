// The sets of chart colors, for every theme of the project, in light and in dark: each color can be seen on the page and on a card, and two series side by
// side can be told apart, also by a person who sees red and green alike.
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { CHART_PALETTES } from '../../config/names.ts';
import { parseConfig } from '../../config/parse-config.ts';
import { registry, roles } from '../../fixtures/semantic-colors.ts';
import { parseTokenTree } from '../../boundaries/token-tree.ts';
import { colorBlindDistance, seenDistance } from './color-vision.ts';
import { contrast } from './color.ts';
import { generateTokens } from './index.ts';
import { flatten, resolveColor } from './tokens.ts';

const BRANDS = path.join(import.meta.dirname, '..', '..', '..', 'site', 'pages', 'overview', 'public', 'brands');
const FILES = fs.readdirSync(BRANDS).filter((file) => file.endsWith('.json'));
const EIGHT = [1, 2, 3, 4, 5, 6, 7, 8];
const STATES = ['good', 'caution', 'serious', 'bad', 'info', 'neutral'];

/** The hex of a color token of a config, in each theme. */
function colorsOf(config: object) {
  const { files } = generateTokens(parseConfig(config), { registry, tokenRoles: roles, templatePrefix: 'cf' });
  const treeAt = (end: string) => {
    const found = [...files].find(([name]) => name.endsWith(end));
    return flatten(parseTokenTree(found?.[1] ?? '', end));
  };
  const base = ['color-ramps', 'color-brand', 'color-chart'].flatMap((name) => [...treeAt(`primitive/${name}.tokens.json`)]);
  return (['light', 'dark'] as const).map((mode) => {
    const tokens = new Map([...base, ...treeAt(`semantic/color.${mode}.tokens.json`)]);
    return { mode, hex: (name: string): string => resolveColor(`color.${name}`, tokens).hex };
  });
}

const themes = [
  { theme: 'the default look', config: {} },
  { theme: 'one yellow', config: { color: { seeds: { from: 'keys', keys: [{ hex: '#E8E060' }] } } } },
  { theme: 'one black', config: { color: { seeds: { from: 'keys', keys: [{ hex: '#111111' }] } } } },
  ...FILES.map((file) => ({ theme: file, config: JSON.parse(fs.readFileSync(path.join(BRANDS, file), 'utf8')) })),
].flatMap(({ theme, config }) => colorsOf(config).map(({ mode, hex }) => ({ theme, mode, hex })));

describe.each(CHART_PALETTES)('the chart palette %s', (set) => {
  const at = (name: string): string => `dataviz.palette.${set}.${name}`;
  const least = set === 'contrast' ? 4.5 : 3;

  it('can be seen on the page and on a card in every theme', () => {
    const names = [...EIGHT.map((n) => `categorical.${n}`), ...STATES.map((state) => `status.${state}`), 'direction.up', 'direction.down'];
    const grounds = ['background.canvas', 'background.surface'];
    const low = themes.flatMap(({ theme, mode, hex }) =>
      names.flatMap((name) =>
        grounds.flatMap((ground) => {
          const ratio = contrast(hex(at(name)), hex(ground));
          return ratio < least ? [`${theme} ${mode}: ${name} ${hex(at(name))} on ${ground} is ${ratio.toFixed(2)}:1`] : [];
        }),
      ),
    );
    expect(low).toEqual([]);
  });

  it('has a label that can be read on each series', () => {
    const low = themes.flatMap(({ theme, mode, hex }) =>
      EIGHT.filter((n) => contrast(hex(at(`on-categorical.${n}`)), hex(at(`categorical.${n}`))) < 4.5).map((n) => `${theme} ${mode}: ${n}`),
    );
    expect(low).toEqual([]);
  });

  it('gives neighbors that can be told apart, also with red-green color blindness', () => {
    const close = themes.flatMap(({ theme, mode, hex }) =>
      EIGHT.slice(1).flatMap((n) => {
        const [one, other] = [hex(at(`categorical.${n - 1}`)), hex(at(`categorical.${n}`))];
        const [seen, blind] = [seenDistance(one, other), colorBlindDistance(one, other)];
        return seen < 15 || blind < 8 ? [`${theme} ${mode}: ${n - 1} ${one} and ${n} ${other}: ${seen.toFixed(1)}, ${blind.toFixed(1)}`] : [];
      }),
    );
    expect(close).toEqual([]);
  });
});

describe('the chart palette of the config', () => {
  const plain = [...EIGHT.map((n) => `categorical.${n}`), ...EIGHT.map((n) => `on-categorical.${n}`), ...STATES.map((s) => `status.${s}`), 'scale.9'];

  it.each(CHART_PALETTES)('%s is what a chart draws with when it names none', (set) => {
    for (const { hex } of colorsOf({ chart: { defaultPalette: set } })) {
      expect(plain.map((name) => hex(`dataviz.${name}`))).toEqual(plain.map((name) => hex(`dataviz.palette.${set}.${name}`)));
    }
  });

  it('is the standard one when the config names none', () => {
    const [light] = colorsOf({});
    expect(light?.hex('dataviz.categorical.1')).toBe(light?.hex('dataviz.palette.standard.categorical.1'));
  });

  it('brand starts with the main color of the brand', () => {
    const [light] = colorsOf({ color: { seeds: { from: 'keys', keys: [{ hex: '#6B2FB3' }] } } });
    expect(light?.hex('dataviz.palette.brand.categorical.1')).toBe('#6B2FB3');
  });
});

describe('the distance of two colors', () => {
  it('is nothing for one color, and falls for red and green when they look alike', () => {
    expect(seenDistance('#C8393A', '#C8393A')).toBe(0);
    expect(colorBlindDistance('#B24A3A', '#6F7A2E')).toBeLessThan(seenDistance('#B24A3A', '#6F7A2E') / 2);
  });
});
