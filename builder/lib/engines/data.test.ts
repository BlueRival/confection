import { describe, expect, it } from 'vitest';
import { parseConfig } from '../../config/parse-config.ts';
import { STOCK_FOLDER } from '../../pipeline/stock-folder.ts';
import { parseTokenRoles } from '../../pipeline/token-roles.ts';
import { brandFile } from './color-brand.tokens.ts';
import { buildRamps, rampsFile } from './color-ramps.tokens.ts';
import { buildSemanticColor } from './color.tokens.ts';
import { normalizeConfig } from './config.ts';
import type { NormalizedConfig } from './config.ts';
import { buildData } from './data.ts';
import { toJson } from './json.ts';
import { makePalette } from './palette.ts';
import { registryOf } from './registry.ts';
import type { JsonValue } from '../../pipeline/schemas.ts';

const registry = registryOf(STOCK_FOLDER);
const tokenRoles = parseTokenRoles(registry.text('token-roles.json'));
const FAMILIES = (first: string, anchor?: string) => [
  { name: first, ...(anchor === undefined ? {} : { anchor }) },
  { name: 'red', anchor: '#B9473E' },
  { name: 'purple', anchor: '#984FA6' },
  { name: 'green', anchor: '#05893E' },
  { name: 'yellow', anchor: '#E6C13B' },
  { name: 'pink', anchor: '#D2557F' },
  { name: 'cyan', anchor: '#007E9A' },
  { name: 'slate' },
];
const BAND = { style: 'gradient', stops: ['#112233', '#445566'] };

interface Options {
  readonly first?: string;
  readonly anchor?: string;
  readonly brand?: readonly { name: string; hex: string }[];
  readonly ink?: string;
  readonly band?: Record<string, JsonValue>;
  readonly shadowColor?: 'ink' | 'neutral';
  readonly official?: readonly { name: string; hex: string }[];
  readonly roles?: Record<string, JsonValue>;
}

/** The inputs of buildData for a config, made the way the engines make them. */
const inputsOf = ({
  first = 'blue',
  anchor,
  brand = [{ name: first, hex: '#2557d6' }],
  ink,
  band = BAND,
  shadowColor,
  official,
  roles,
}: Options = {}) => {
  const config = parseConfig({
    color: {
      brand,
      families: FAMILIES(first, anchor),
      neutral: { name: 'slate', hueFrom: first, tint: 'low' },
      ...(ink === undefined ? {} : { ink }),
      ...(official === undefined ? {} : { official }),
      ...(roles === undefined ? {} : { roles }),
    },
    signature: { band },
    ...(shadowColor === undefined ? {} : { shape: { shadowColor } }),
  });
  const cfg = normalizeConfig(config, { templatePrefix: 'tp', prefix: 'zz' }, registry);
  const rampsObj = rampsFile(cfg, buildRamps(cfg), registry);
  const brandObj = brandFile(cfg, registry);
  const palette = makePalette(cfg, { rampsObj, brandObj, chartObj: registry.tokens('tokens/primitive/color-chart.tokens.json') });
  const semantic = buildSemanticColor(cfg, palette, { stock: registry, roles: tokenRoles });
  const chart = registry.text('tokens/primitive/color-chart.tokens.json');
  const files = new Map([
    ['primitive/color-ramps.tokens.json', toJson(rampsObj)],
    ['primitive/color-brand.tokens.json', toJson(brandObj)],
    ['primitive/color-chart.tokens.json', chart],
    ['semantic/color.light.tokens.json', toJson(semantic.light)],
    ['semantic/color.dark.tokens.json', toJson(semantic.dark)],
  ]);
  return { cfg, parts: { files, palette, semantic, registry, tokenRoles } };
};
const dataOf = (options: Options = {}) => {
  const { cfg, parts } = inputsOf(options);
  return buildData(cfg, parts);
};
type Inputs = ReturnType<typeof inputsOf>;
const build = (inputs: Inputs, cfg: NormalizedConfig = inputs.cfg) => buildData(cfg, inputs.parts);

/** The members of a data object by these names. */
const members = (data: JsonValue, names: readonly string[]): JsonValue => {
  const found: Record<string, JsonValue> = {};
  if (typeof data === 'object' && data !== null) {
    for (const [key, value] of Object.entries(data)) {
      if (names.includes(key)) {
        found[key] = value;
      }
    }
  }
  return found;
};
/** The value at a dotted path of a data tree, or undefined. */
const at = (data: JsonValue | undefined, path: string): JsonValue | undefined => {
  let node = data;
  for (const name of path.split('.')) {
    if (typeof node !== 'object' || node === null) {
      return undefined;
    }
    node = Object.entries(node).find(([key]) => key === name)?.[1];
  }
  return node;
};

describe('buildData of a config with the template names', () => {
  const data = dataOf();

  it('gives the families by role with the name and its capitalized form', () => {
    expect(at(data, 'fam')).toEqual({
      primary: { name: 'blue', nameCap: 'Blue' },
      error: { name: 'red', nameCap: 'Red' },
      visited: { name: 'purple', nameCap: 'Purple' },
      success: { name: 'green', nameCap: 'Green' },
      warning: { name: 'yellow', nameCap: 'Yellow' },
      accent: { name: 'pink', nameCap: 'Pink' },
      info: { name: 'cyan', nameCap: 'Cyan' },
      neutral: { name: 'slate', nameCap: 'Slate' },
    });
    expect(at(data, 'families')).toEqual({});
  });

  it('gives the hex of the ramp grades, of the brand, and of the semantic colors of each theme', () => {
    expect([at(data, 'hex.color.white'), at(data, 'hex.color.blue.5'), at(data, 'hex.color.brand.blue')]).toEqual(['#FFFFFF', '#EBF1FF', '#2557D6']);
    expect([at(data, 'hexLight.color.text.primary'), at(data, 'hexDark.color.text.primary')]).toEqual(['#1A1D22', '#EFF1F5']);
  });

  it('gives only the semantic tokens as the colors of a theme', () => {
    expect([at(data, 'hexLight.color.blue'), at(data, 'hexDark.color.blue')]).toEqual([undefined, undefined]);
  });

  it('gives the description of a token in the words of its token file', () => {
    expect(at(data, 'tokenNote.color.white')).toBe('Pure white, used for canvas and for text on dark fills.');
  });
});

describe('buildData of a config with the template names, for the icons, the band, and the facts', () => {
  const data = dataOf();

  it('gives the icon set, its name, whether it follows the text family, and the words of its style', () => {
    expect(at(data, 'icons')).toEqual({
      style: 'soft',
      name: 'Soft',
      followsText: true,
      strokeWidth: '2',
      lineCap: 'round',
      lineJoin: 'round',
      cornerRadius: '1.5',
      lineCapValue: 'round',
      lineJoinValue: 'round',
    });
  });

  it('gives the band with its stops and the share of each stop', () => {
    expect(members(data, ['band', 'theme'])).toEqual({
      band: { name: 'brand band', style: 'gradient', count: 2, stops: ['#112233', '#445566'], percent: 50 },
      theme: { default: 'light' },
    });
  });

  it('gives the facts of the brand colors, the named tokens, and the actions', () => {
    expect(members(data, ['brandColor', 'named', 'actions'])).toEqual({
      brandColor: { primary: true, anchor: '2557D6', text: true, fill: true, warning: false },
      named: { darkCanvas: 'color.slate.95', shadow: 'color.slate.90' },
      actions: { primary: 'solid', accent: 'none', accentBrand: false },
    });
  });
});

describe('buildData of tokens with no descriptions', () => {
  it('gives no notes when every description is empty', () => {
    const inputs = inputsOf();
    const files = new Map([...inputs.parts.files].map(([path, text]) => [path, text.replace(/"\$description": "[^"]*"/g, '"$description": ""')]));
    expect(at(buildData(inputs.cfg, { ...inputs.parts, files }), 'tokenNote')).toEqual({});
  });
});

describe('buildData of a config that names its first family in its own words', () => {
  const data = dataOf({ first: 'ocean' });

  it('gives the template name of each renamed family with the name the config gave', () => {
    expect([at(data, 'families'), at(data, 'fam.primary')]).toEqual([{ blue: 'ocean' }, { name: 'ocean', nameCap: 'Ocean' }]);
  });

  it('gives the colors by the template names, the brand color under both names, and the dataviz names in the template words', () => {
    expect([
      at(data, 'hex.color.blue.5'),
      at(data, 'hex.color.brand.ocean'),
      at(data, 'hex.color.brand.blue'),
      at(data, 'hexLight.color.dataviz.sequential.blue.1'),
    ]).toEqual(['#EBF1FF', '#2557D6', '#2557D6', '#EBF1FF']);
    expect(Object.keys(at(data, 'hexLight.color.dataviz.diverging') ?? {})).toEqual(['red-blue']);
  });
});

describe('buildData of a config with brand colors of both names of a renamed family', () => {
  const data = dataOf({
    first: 'ocean',
    brand: [
      { name: 'ocean', hex: '#2557d6' },
      { name: 'blue', hex: '#112233' },
    ],
    official: [{ name: 'ocean', hex: '#336699' }],
  });

  it('keeps the value of a brand color that already has the template name', () => {
    expect([at(data, 'hex.color.brand.ocean'), at(data, 'hex.color.brand.blue')]).toEqual(['#2557D6', '#112233']);
  });

  it('gives the template name to the colors of an official site as well', () => {
    expect([at(data, 'hex.color.brand.official.ocean'), at(data, 'hex.color.brand.official.blue')]).toEqual(['#336699', '#336699']);
  });
});

describe('buildData of the band', () => {
  it('gives no stops, and zero percent, for a band with none', () => {
    expect(at(dataOf({ band: { style: 'none' } }), 'band')).toEqual({ name: 'brand band', style: 'none', count: 0, stops: [], percent: 0 });
  });

  it('gives each of three stops a third, rounded to four places', () => {
    expect(at(dataOf({ band: { style: 'stripes', stops: ['#112233', '#445566', '#778899'] } }), 'band.percent')).toBe(33.3333);
  });
});

describe('buildData of the named tokens', () => {
  it('names the ink for the shadow when the shadow takes the ink', () => {
    expect(at(dataOf({ ink: '#101820', shadowColor: 'ink' }), 'named.shadow')).toBe('color.brand.ink');
  });

  it('names the darkest neutral grade for the shadow when the shadow takes the ink and the brand has none', () => {
    expect(at(dataOf({ shadowColor: 'ink' }), 'named.shadow')).toBe('color.slate.95');
  });
});

describe('buildData of the brand color facts', () => {
  it('says the brand has no color of the first family, and gives the anchor of the family', () => {
    const data = dataOf({ anchor: '#3366CC', brand: [{ name: 'other', hex: '#0A2A66' }] });
    expect(at(data, 'brandColor')).toEqual({ primary: false, anchor: '3366CC', text: false, fill: false, warning: false });
  });
});

describe('buildData of an accent action', () => {
  it('says the accent action is solid', () => {
    expect(at(dataOf({ roles: { accentAction: 'solid' } }), 'actions.accent')).toBe('solid');
  });
});

describe('buildData of a dark theme with fewer tokens than the light theme', () => {
  it('gives the colors of each theme from the tokens that the theme has', () => {
    const plain = inputsOf();
    const accent = inputsOf({ roles: { accentAction: 'solid' } });
    const data = buildData(accent.cfg, { ...accent.parts, semantic: { ...accent.parts.semantic, dark: plain.parts.semantic.dark } });
    expect([typeof at(data, 'hexLight.color.action.accent.background'), at(data, 'hexDark.color.action.accent')]).toEqual(['string', undefined]);
  });
});

describe('buildData of token roles that name tokens the theme does not have', () => {
  it('says the brand text is not a brand color and the accent action is not filled with the brand color', () => {
    const inputs = inputsOf({ roles: { accentAction: 'solid' } });
    const missing = {
      ...tokenRoles,
      roles: { ...tokenRoles.roles, 'engines.brand-text': 'color.text.nowhere', 'engines.accent-action': 'color.action.nowhere' },
    };
    const data = buildData(inputs.cfg, { ...inputs.parts, tokenRoles: missing });
    expect([at(data, 'brandColor.text'), at(data, 'actions.accentBrand')]).toEqual([false, false]);
  });
});

describe('buildData of inputs that are not complete', () => {
  it('fails when the primitive colors have no brand group', () => {
    const inputs = inputsOf();
    expect(() => build({ ...inputs, parts: { ...inputs.parts, palette: { ...inputs.parts.palette, primitives: new Map() } } })).toThrow(
      new TypeError('The primitive colors have no color.brand group'),
    );
  });

  it('fails when the config has no color family', () => {
    const inputs = inputsOf();
    expect(() => build(inputs, { ...inputs.cfg, families: [] })).toThrow(new TypeError('The config has no color family'));
  });
});
