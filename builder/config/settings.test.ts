// Every setting of the config changes the library, or the build says that it does not. Each setting here has a config without it and one with it. The
// list is held against the schema, so a new setting needs its line.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { fontFamiliesOf } from '../builders/fonts/font-files.ts';
import { buildValues } from '../builders/values/build-values.ts';
import { settingsOfSchema } from '../fixtures/setting-paths.ts';
import { makeTheme } from '../make-theme.ts';
import { removeWhole } from '../pipeline/remove-tree.ts';
import { IGNORED_SETTINGS } from './ignored-settings.ts';
import { parseConfig } from './parse-config.ts';

const codeBlockSheet = path.join(import.meta.dirname, '..', '..', 'src', 'components', 'content', 'code-block', 'code-block.css');
const seeds = { from: 'keys', keys: [{ hex: '#2557D6', name: 'blue' }] };
const type = { headings: { category: 'sans-humanist' }, body: { category: 'sans-humanist' }, plain: { category: 'mono' } };
const NAMES = ['blue', 'red', 'purple', 'green', 'yellow', 'pink', 'cyan', 'slate'];
const ANCHORS = ['#2557D6', '#B9473E', '#984FA6', '#05893E', '#E6C13B', '#D2557F', '#007E9A'];
const families = NAMES.map((name, i) => (ANCHORS[i] === undefined ? { name } : { name, anchor: ANCHORS[i] }));
const neutral = { name: 'slate', hueFrom: 'blue', tint: 'low' };
const blue = { name: 'blue', hex: '#2557D6' };
const ON_INK = { brandSurface: 'ink', darkCanvas: 'ink' };
const INK = { name: 'ink', hex: '#101820' };
const explicit = { brand: [blue], families, neutral };

type Pair = readonly [without: object, with_: object];
const seeded = (change: object, base: object = {}): Pair => [{ color: { seeds, ...base } }, { color: { seeds, ...base, ...change } }];
const spelled = (change: object): Pair => [{ color: explicit }, { color: { ...explicit, ...change } }];
const typed = (change: object): Pair => [{ type }, { type: { ...type, ...change } }];
const top = (key: string, value: object): Pair => [{ name: 'Example' }, { name: 'Example', [key]: value }];
const STOPS = [
  { hex: '#112233', name: 'night' },
  { hex: '#AA3344', name: 'dusk' },
];
const band = (change: object): Pair => [{ signature: { band: { stops: STOPS } } }, { signature: { band: { stops: STOPS, ...change } } }];
const role = (name: string, family: string): readonly [string, Pair] => [`color.roles.${name}`, spelled({ roles: { [name]: family } })];

const SETTINGS: ReadonlyMap<string, Pair> = new Map<string, Pair>([
  ['prefix', [{}, { prefix: 'acme' }]],
  ['name', [{}, { name: 'Example' }]],
  ['theme.default', [{}, { theme: { default: 'dark' } }]],
  ['color.seeds.from', [{}, { color: { seeds: { from: 'logo', logo: 'logo.svg' } } }]],
  ['color.seeds.logo', [{ color: { seeds: { from: 'logo', logo: 'other.svg' } } }, { color: { seeds: { from: 'logo', logo: 'logo.svg' } } }]],
  ['color.seeds.keys[].hex', [{}, { color: { seeds: { from: 'keys', keys: [{ hex: '#2D6A4F' }] } } }]],
  ['color.seeds.keys[].name', [{}, { color: { seeds: { from: 'keys', keys: [{ hex: '#2557D6', name: 'ocean' }] } } }]],
  [
    'color.fit',
    seeded({ seeds: { from: 'keys', keys: [{ hex: '#E8E060' }] }, fit: 'snap' }, { seeds: { from: 'keys', keys: [{ hex: '#E8E060' }] } }),
  ],
  ['color.harmony', seeded({ harmony: 'triadic' })],
  ['color.ramp.chroma', seeded({ ramp: { chroma: 'vivid' } })],
  ['color.ramp.hueDrift', seeded({ ramp: { hueDrift: 'natural' } })],
  ['color.ink', seeded({ ink: '#401020' })],
  ['color.ink.hex', seeded({ ink: { hex: '#401020' } })],
  ['color.ink.description', seeded({ ink: { hex: '#401020', description: 'The ink.' } }, { ink: { hex: '#401020' } })],
  ['color.neutral.name', seeded({ neutral: { name: 'ash' } })],
  ['color.neutral.tint', seeded({ neutral: { tint: 'medium' } })],
  ['color.neutral.hue', seeded({ neutral: { hue: 'warm' } })],
  ['color.neutral.hueHex', seeded({ neutral: { hueHex: '#AA5500' } })],
  ['color.neutral.hueFrom', seeded({ neutral: { hueFrom: 'red' } })],
  ['color.brand[].name', spelled({ brand: [{ ...blue, name: 'ocean' }] })],
  ['color.brand[].hex', spelled({ brand: [{ ...blue, hex: '#2D6A4F' }] })],
  ['color.brand[].description', spelled({ brand: [{ ...blue, description: 'Our blue.' }] })],
  // The label is in the description of the ink, for a brand color of that name.
  [
    'color.brand[].label',
    [spelled({ brand: [blue, INK], roles: ON_INK })[1], spelled({ brand: [blue, { ...INK, label: 'Our ink' }], roles: ON_INK })[1]],
  ],
  ['color.brand[].title', spelled({ brand: [{ ...blue, title: 'Our blue' }] })],
  ['color.brand[].role', spelled({ brand: [{ ...blue, role: 'Our blue.' }] })],
  ['color.brand[].summary', spelled({ brand: [{ ...blue, summary: 'Our blue.' }] })],
  ['color.official[].name', spelled({ official: [{ name: 'print', hex: '#112233' }] })],
  ['color.official[].hex', spelled({ official: [{ name: 'print', hex: '#112233' }] })],
  [
    'color.official[].description',
    [
      spelled({ official: [{ name: 'print', hex: '#112233' }] })[1],
      spelled({ official: [{ name: 'print', hex: '#112233', description: 'For print.' }] })[1],
    ],
  ],
  ['color.families[].name', spelled({ families: families.map((one) => (one.name === 'pink' ? { ...one, name: 'rose' } : one)) })],
  ['color.families[].anchor', spelled({ families: families.map((one) => (one.name === 'pink' ? { ...one, anchor: '#AA3377' } : one)) })],
  role('primary', 'green'),
  role('error', 'pink'),
  role('visited', 'pink'),
  role('success', 'cyan'),
  role('warning', 'red'),
  role('accent', 'purple'),
  role('info', 'purple'),
  [
    'color.roles.gradientEnd',
    [spelled({ roles: { primaryAction: 'gradient' } })[1], spelled({ roles: { primaryAction: 'gradient', gradientEnd: 'green' } })[1]],
  ],
  ['color.roles.brandSurface', seeded({ roles: { brandSurface: 'ink' } }, { ink: '#401020' })],
  ['color.roles.darkCanvas', seeded({ roles: { darkCanvas: 'ink' } }, { ink: '#401020' })],
  ['color.roles.primaryAction', seeded({ roles: { primaryAction: 'gradient' } })],
  ['color.roles.accentAction', seeded({ roles: { accentAction: 'solid' } })],
  ['color.officialCell', spelled({ officialCell: 'hex' })],
  ['type.headings.category', typed({ headings: { category: 'serif-slab' } })],
  ['type.headings.family', typed({ headings: { family: 'Aleo' } })],
  ['type.body.category', typed({ body: { category: 'serif-slab' } })],
  ['type.body.family', typed({ body: { family: 'Inter' } })],
  ['type.plain.family', typed({ plain: { family: 'JetBrains Mono' } })],
  ['type.site', typed({ site: 'Inter' })],
  ['type.host', typed({ host: 'google' })],
  ['type.iconStyle', typed({ iconStyle: 'sharp' })],
  ['shape.corners', [{}, { shape: { corners: 12 } }]],
  ['shape.lines', [{}, { shape: { lines: 'strong' } }]],
  ['shape.containers', [{}, { shape: { containers: 'rounder' } }]],
  ['shape.badges', [{}, { shape: { badges: 'same' } }]],
  ['shape.elevation', [{}, { shape: { elevation: 'flat' } }]],
  ['shape.shadowColor', [{ color: { seeds, ink: '#401020' } }, { color: { seeds, ink: '#401020' }, shape: { shadowColor: 'ink' } }]],
  ['signature.band.name', band({ name: 'ribbon' })],
  ['signature.band.style', band({ style: 'stripes' })],
  ['signature.band.description', band({ description: 'from the sign' })],
  ['signature.band.note', band({ note: 'as on the sign' })],
  ['signature.band.stops[]', band({ stops: ['#112233', '#33AA44'] })],
  ['signature.band.stops[].hex', band({ stops: [STOPS[0], { hex: '#33AA44', name: 'dusk' }] })],
  ['signature.band.stops[].name', band({ stops: [STOPS[0], { hex: '#AA3344', name: 'brick' }] })],
  ['brand.formalName', top('brand', { formalName: 'Example Incorporated' })],
  ['brand.reference', top('brand', { reference: 'the Example' })],
  ['brand.adjective', top('brand', { adjective: 'Exemplary' })],
  ['brand.site', top('brand', { site: 'example.com' })],
  ['brand.officialSite', top('brand', { officialSite: true })],
  ['brand.footerLink', top('brand', { footerLink: 'Legal' })],
  ['terms.serviceName', top('terms', { serviceName: 'Tools' })],
  ['place.region', top('place', { region: 'CA' })],
  ['place.postalCode', top('place', { postalCode: '94105' })],
  ['fiscal.startMonth', top('fiscal', { startMonth: 'July' })],
  ['compat.fontSizeOrder', top('compat', { fontSizeOrder: 'trailing' })],
]);
// What a theme does not show: build-library.test.ts builds a library with each of these. The last three allow one value.
const ELSEWHERE = ['terms.tenant', 'terms.identifier', 'sourceMaps', 'minify', 'obfuscate', 'schema', 'color.chart', 'type.plain.category'];
// These have an effect in one form of the color section alone, and the pair here is of that form.
const IN_ONE_FORM = ['color.neutral.hue'];

let base = '';
beforeAll(() => {
  base = fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()), 'settings-'));
  fs.writeFileSync(path.join(base, 'logo.svg'), '<svg><path fill="#2D6A4F"/></svg>');
  fs.writeFileSync(path.join(base, 'other.svg'), '<svg><path fill="#AD2F22"/></svg>');
});
afterAll(() => removeWhole(base));

// Everything that a library gets from the theme of a config, as text, and what the build says.
async function made(raw: object): Promise<{ readonly library: string; readonly report: readonly string[] }> {
  const config = parseConfig(raw);
  const work = fs.mkdtempSync(path.join(base, 'theme-'));
  const { data, report, ...theme } = await makeTheme(config, { work, codeBlockSheet, references: base });
  return { library: JSON.stringify([theme, buildValues(config, data), fontFamiliesOf(data)]), report };
}

it('has a line for every setting of the schema, and for no other', () => {
  expect([...SETTINGS.keys(), ...ELSEWHERE].toSorted()).toEqual(
    settingsOfSchema()
      .map((setting) => setting.path)
      .toSorted(),
  );
});

describe('a setting of the config', () => {
  it.each([...SETTINGS].map(([setting, pair]) => ({ setting, pair })))(
    '$setting changes the library, or the build says that it does not',
    async ({ setting, pair }) => {
      const [without, changed] = await Promise.all(pair.map(made));
      const isIgnored = IGNORED_SETTINGS.some((ignored) => ignored.setting === setting) && !IN_ONE_FORM.includes(setting);
      expect(changed?.library === without?.library).toBe(isIgnored);
      expect(changed?.report.some((line) => line.startsWith(`${setting} has no effect`))).toBe(isIgnored);
    },
  );
});

it('says that the neutral has no hue by name when the config lists its families', async () => {
  const { report } = await made({ color: { ...explicit, neutral: { ...neutral, hue: 'warm' } } });
  expect(report).toContain('color.neutral.hue has no effect: with color.families, set the hue of the neutral with hueFrom or hueHex.');
});
