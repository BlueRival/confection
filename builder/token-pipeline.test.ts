// What the token steps give each other for three configs: no config at all, a config with one color and system fonts, and a config with brand colors,
// web fonts, another prefix, and other family names. Each config runs through the engines and the token files once.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { tokenValuesSchema } from './boundaries/token-values.ts';
import { libraryValuesSchema } from './boundaries/library-values.ts';
import { parseCodeColorChoices, CODE_COLOR_CHOICES_FILE } from './boundaries/code-color-choices.ts';
import { fontFamiliesOf } from './builders/fonts/font-files.ts';
import { ICON_SHEET, iconSheet, readIconStyle } from './builders/icons/icon-sheet.ts';
import { PALETTE_CHOICES_FILE, buildPalette } from './builders/palette/build-palette.ts';
import { codeColorsCss, describeCodeColors } from './builders/palette/code-colors.ts';
import { renamesOf } from './builders/prefix/rename-families.ts';
import { bandStopsOf, bandStopsRule } from './builders/values/band-stops.ts';
import { buildValues } from './builders/values/build-values.ts';
import { fixtureConfig, runTokens } from './fixtures/token-pipeline.ts';
import type { TokenRun } from './fixtures/token-pipeline.ts';
import { registryOf } from './lib/engines/registry.ts';
import { STOCK_FOLDER } from './pipeline/stock-folder.ts';

const CASES = [
  { name: 'no config', fixture: undefined, prefix: 'cf', fontFolders: ['atkinson-hyperlegible-next', 'fira-code'], primary: 'blue' },
  { name: 'one color and system fonts', fixture: 'lean', prefix: 'lnx', fontFolders: [], primary: 'green' },
  {
    name: 'brand colors and web fonts',
    fixture: 'public',
    prefix: 'ec',
    fontFolders: ['aleo', 'atkinson-hyperlegible-next', 'atkinson-hyperlegible-mono'],
    primary: 'blue',
  },
] as const;

const registry = registryOf(STOCK_FOLDER);
let base = '';
const runs = new Map<string, TokenRun>();
const runOf = (name: string): TokenRun => {
  const run = runs.get(name);
  if (run === undefined) {
    throw new Error(`no run for ${name}`);
  }
  return run;
};

beforeAll(() => {
  base = fs.mkdtempSync(path.join(os.tmpdir(), 'token-pipeline-'));
  for (const one of CASES) {
    runs.set(one.name, runTokens(fixtureConfig(one.fixture), path.join(base, one.prefix)));
  }
});
afterAll(() => {
  fs.rmSync(base, { recursive: true });
});

// A space is written in rem, and a token that points at one in px. The default text size of a page makes them the same length.
const inPx = (value = ''): string => value.replace(/^([\d.]+)rem$/, (_, size: string) => `${Number(size) * 16}px`);

describe.each(CASES)('a config with $name', ({ name, prefix, fontFolders, primary }) => {
  it('gives token values of both themes under the same names', () => {
    const { light, dark } = runOf(name).outputs;
    expect(Object.keys(tokenValuesSchema.parse(light)).length).toBeGreaterThan(400);
    expect(Object.keys(dark)).toEqual(Object.keys(light));
  });

  it('names every custom property with the prefix of the config', () => {
    const names = runOf(name).outputs.css.match(/--[a-z0-9]+-/g) ?? [];
    expect(new Set(names)).toEqual(new Set([`--${prefix}-`]));
  });

  it('gives the module of the token values and its types', () => {
    const { mjs, dts, customMedia } = runOf(name).outputs;
    expect(mjs).toContain('export const');
    expect(dts).toContain('export declare const');
    expect(customMedia).toContain(`@custom-media --${prefix}-`);
  });

  it('gives values that the components can read', () => {
    const run = runOf(name);
    const values = libraryValuesSchema.parse(buildValues(run.config, run.data));
    expect(values.brand.name).toBe(run.config.name ?? '');
    expect(values.brand.serviceName).toBe('Services');
  });

  it('gives the palette, with the primary family of the config', () => {
    const run = runOf(name);
    const palette = buildPalette(run.data, { prefix, choicesText: registry.text(PALETTE_CHOICES_FILE) });
    expect(palette.primary).toBe(primary);
    expect(palette.offered.length).toBeGreaterThan(0);
    expect(palette.css).toContain(`--${prefix}-palette-background:`);
    expect(palette.colors.map((color) => color.name)).toEqual(palette.offered);
    // The stylesheet sets the light colors first, then the dark ones.
    const inCss = (colorName: string, part: string): (string | undefined)[] =>
      [...palette.css.matchAll(new RegExp(`--${prefix}-palette-${colorName}-${part}: ([^;]+);`, 'g'))].map((found) => found[1]).slice(0, 2);
    for (const { name: color, light, dark } of palette.colors) {
      expect([light.background, dark.background]).toEqual(inCss(color, 'background'));
      expect([light.foreground, dark.foreground]).toEqual(inCss(color, 'foreground'));
    }
  });

  it('describes every token with the values of both themes, and an alias that has the value it points at', () => {
    const { described, light, dark } = runOf(name).outputs;
    expect(Object.fromEntries(described.map((token) => [token.name, token.light.value]))).toEqual(light);
    expect(Object.fromEntries(described.map((token) => [token.name, token.dark.value]))).toEqual(dark);
    const pointing = described.filter((token) => token.light.alias !== undefined);
    expect(pointing.length).toBeGreaterThan(100);
    expect(pointing.filter((token) => inPx(light[token.light.alias ?? '']) !== inPx(token.light.value)).map((token) => token.name)).toEqual([]);
  });

  it('gives the colors of code from the palette and the token values', () => {
    const run = runOf(name);
    const palette = buildPalette(run.data, { prefix, choicesText: registry.text(PALETTE_CHOICES_FILE) });
    const source = {
      prefix,
      theme: 'light' as const,
      roles: { primary: palette.primary, neutral: palette.neutral },
      surface: 'color.background.surface-sunken',
      light: run.outputs.light,
      dark: run.outputs.dark,
      choices: parseCodeColorChoices(registry.text(CODE_COLOR_CHOICES_FILE)),
    };
    const css = codeColorsCss(source);
    const described = describeCodeColors(source);
    expect(described.length).toBeGreaterThan(0);
    for (const { property, light, dark } of described) {
      const [inLight, inDark] = [...css.matchAll(new RegExp(`${property}: var\\((--[^)]+)\\)`, 'g'))].map((found) => found[1]);
      const propertyOf = (alias = ''): string => `--${prefix}-${alias.replaceAll('.', '-')}`;
      expect([propertyOf(light.alias), propertyOf(dark.alias)]).toEqual([inLight, inDark]);
      expect([light.value, dark.value]).toEqual([run.outputs.light[light.alias ?? ''], run.outputs.dark[dark.alias ?? '']]);
    }
  });

  it('gives the colors of the band with one stop for each band color', () => {
    const run = runOf(name);
    const { band } = buildValues(run.config, run.data);
    const stops = bandStopsRule(bandStopsOf(run.data, prefix)).match(/signature-band-\d+/g) ?? [];
    expect(stops).toHaveLength(band.count);
  });

  it('names the font folders that the config needs', () => {
    expect(fontFamiliesOf(runOf(name).data).map((font) => font.folder)).toEqual(fontFolders);
  });

  it('gives the style that the icon sheet is drawn in', () => {
    const sheet = iconSheet(
      prefix,
      [['dot', '<circle cx="12" cy="12" r="1" style="r:var(--cf-icon-dot-cap)"/>']],
      readIconStyle(runOf(name).outputs.light),
    );
    expect(ICON_SHEET).toBe('icons.css');
    expect(sheet).toContain(`.${prefix}-icon-dot {`);
  });
});

describe('the family names of a config', () => {
  it.each([
    ['no config', { pink: 'violet' }],
    ['one color and system fonts', { blue: 'green', green: 'emerald', pink: 'teal', slate: 'gray' }],
    ['brand colors and web fonts', { pink: 'olive', cyan: 'teal' }],
  ])('with %s: the names of the source, then the names of the config', (name, renames) => {
    expect(renamesOf(runOf(name).data)).toEqual(renames);
  });
});

type Values = Readonly<Record<string, string>>;
// What is different in `values`: every value that `base` does not have, and null for every name that only `base` has.
const changesFrom = (base: Values, values: Values): Readonly<Record<string, string | null>> => ({
  ...Object.fromEntries(Object.entries(values).filter(([name, value]) => base[name] !== value)),
  ...Object.fromEntries(Object.keys(base).flatMap((name) => (name in values ? [] : [[name, null]]))),
});

// Each value is recorded once: those of the dark theme where they differ from the light theme, and those of the second config where they differ from the
// first one. Together the files hold every token of both configs.
describe('the token values of the reference configs', () => {
  const lean = () => runOf('one color and system fonts').outputs;

  it.each(CASES.filter((one) => one.fixture !== undefined))('are the same as the last proven build for $name', async ({ name, fixture }) => {
    const { light, dark } = runOf(name).outputs;
    const recorded = { light: changesFrom(fixture === 'lean' ? {} : lean().light, light), dark: changesFrom(light, dark) };
    await expect(`${JSON.stringify(recorded, null, 2)}\n`).toMatchFileSnapshot(`./fixtures/proven/${fixture}.tokens.json`);
  });

  it.each(CASES)('are those of the module that the library delivers, for $name', async ({ name }) => {
    const { light, dark, mjs } = runOf(name).outputs;
    expect(await import(`data:text/javascript,${encodeURIComponent(mjs)}`)).toMatchObject({ light, dark });
  });
});
