// CONFIG.md, which lists every setting for the people who write a config, holds the settings and the choices of the schema.
import fs from 'node:fs';
import path from 'node:path';
import { expect, it } from 'vitest';
import { settingsOfSchema } from '../fixtures/setting-paths.ts';
import { IGNORED_SETTINGS } from './ignored-settings.ts';
import { parseConfig } from './parse-config.ts';

const text = fs.readFileSync(path.join(import.meta.dirname, '..', '..', 'CONFIG.md'), 'utf8');
const rows = [...text.matchAll(/^\| `([^`]+)` +\| (.+?) +\| (.+?) +\| (.+?) +\|$/gm)].map(
  ([, setting = '', values = '', byDefault = '', what = '']) => ({
    setting,
    values,
    byDefault,
    what,
  }),
);
const settings = settingsOfSchema();
const written = (setting: string): string | undefined => rows.find((row) => row.setting === setting)?.byDefault;

it('names every setting of the schema once, and no other', () => {
  expect(rows.map((row) => row.setting).toSorted()).toEqual(settings.map((setting) => setting.path).toSorted());
});

it('names the values of each choice', () => {
  const choices = settings.filter((setting) => setting.choices.length > 0);
  expect(choices.length).toBeGreaterThan(20);
  expect(choices.map(({ path: setting }) => [setting, rows.find((row) => row.setting === setting)?.values])).toEqual(
    choices.map(({ path: setting, choices: values }) => [setting, values.join(', ')]),
  );
});

it('names the default that the schema gives a setting', () => {
  const { prefix, sourceMaps, minify, obfuscate, theme, color, terms, place, fiscal, brand } = parseConfig({});
  const defaults = {
    prefix,
    sourceMaps,
    minify,
    obfuscate,
    'theme.default': theme.default,
    'color.ramp.chroma': color.ramp.chroma,
    'color.ramp.hueDrift': color.ramp.hueDrift,
    'color.seeds.keys[].hex': color.seeds?.keys?.[0]?.hex,
    'terms.tenant': terms.tenant,
    'terms.identifier': terms.identifier,
    'terms.serviceName': terms.serviceName,
    'place.region': place.region,
    'place.postalCode': place.postalCode,
    'fiscal.startMonth': fiscal.startMonth,
    'brand.officialSite': brand.officialSite,
    'brand.footerLink': brand.footerLink,
  };
  expect(Object.keys(defaults).map(written)).toEqual(Object.values(defaults).map(String));
});

it('says which settings have no effect', () => {
  // The hue of the neutral has one with color.seeds, as its row says.
  const ignored = IGNORED_SETTINGS.map((one) => one.setting).filter((setting) => setting !== 'color.neutral.hue');
  expect(
    rows
      .filter((row) => row.what.startsWith('No effect.'))
      .map((row) => row.setting)
      .toSorted(),
  ).toEqual(ignored.toSorted());
});

it('starts with a config that is valid', () => {
  const example = /```json\n([\s\S]+?)\n```/.exec(text)?.[1] ?? '';
  expect(parseConfig(JSON.parse(example)).prefix).toBe('acme');
});
