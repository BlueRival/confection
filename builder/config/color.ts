// color: the brand's colors in one of two forms, the explicit form (brand and families) or the derived form (seeds). Rules: docs/spec/tokens.md.
import type { z } from 'zod';
import { choice, hex, pattern, reference, text } from './kinds.ts';
import { kindUnion, list, section, whenValid } from './structure.ts';
import { BLENDS, HUE_DRIFTS, type PALETTE_COLORS, RAMP_CHROMAS, RESERVED_BRAND_NAMES, RESERVED_TOKEN_NAMES } from './names.ts';
import { nearest } from './values.ts';

// The template has 8 ramp families, and the engines build one ramp for each.
const FAMILY_COUNT = 8;
const COLOR_NAME = /^[a-z][a-z0-9-]*$/;
const COLOR_NAME_HINT = 'lower case letters, digits and "-", starting with a letter';
// The roles that the derived form lets a person point at a key color with seed:<number>.
export const SEED_ROLES = ['accent', 'info', 'success', 'warning', 'error', 'visited'] as const;
// The roles that name a family.
export const FAMILY_ROLES = ['primary', 'error', 'visited', 'success', 'warning', 'accent', 'info'] as const;

const NO_EFFECT = 'it had no effect, so remove it';

// label is the name in sentences.
const brandColor = section(
  {
    name: pattern(COLOR_NAME, COLOR_NAME_HINT),
    hex: hex(),
    description: text().optional(),
    label: text().optional(),
  },
  { removed: { title: NO_EFFECT, role: NO_EFFECT, summary: NO_EFFECT } },
);

const officialColor = section({ name: pattern(COLOR_NAME, COLOR_NAME_HINT), hex: hex(), description: text().optional() });

const rampFamily = section({ name: pattern(/^[a-z][a-z0-9]*$/, 'lower case letters and digits, starting with a letter'), anchor: hex().optional() });

const seeds = section({
  from: choice(['keys', 'logo']),
  keys: list(section({ hex: hex(), name: text().optional() }), { min: 1, max: 8 }).optional(),
  logo: reference().optional(),
});

const neutral = section({
  name: text().optional(),
  hueFrom: text().optional(),
  hueHex: hex().optional(),
  tint: choice(['none', 'low', 'medium']).optional(),
  hue: choice(['primary', 'warm', 'cool', 'none']).optional(),
});

// Every grade keeps its lightness in every choice, so the contrast between two grades is the same. The neutral family follows its tint alone.
const ramp = section({
  chroma: choice(RAMP_CHROMAS).default('bell'),
  hueDrift: choice(HUE_DRIFTS).default('none'),
}).prefault({});

const roles = section(
  {
    primary: text().optional(),
    error: text().optional(),
    visited: text().optional(),
    success: text().optional(),
    warning: text().optional(),
    accent: text().optional(),
    info: text().optional(),
  },
  {
    removed: {
      brandSurface: 'brand surfaces use color.ink when the brand states one',
      darkCanvas: 'the dark page uses color.ink when the brand states one',
      primaryAction: 'the main button has the brand color, with the text that can be read on it; color.blend: gradient makes it a gradient',
      accentAction: 'there is an accent button when the brand states an accent color',
      gradientEnd: 'color.blend: gradient runs to the accent color',
    },
  },
);

// The exact colors of one theme. The color of a text has a meaning only with the color it stands on.
const palette = section({
  page: hex().optional(),
  surface: hex().optional(),
  raised: hex().optional(),
  quiet: hex().optional(),
  brand: hex().optional(),
  text: hex().optional(),
  mutedText: hex().optional(),
  line: hex().optional(),
  outline: hex().optional(),
  primary: hex().optional(),
  onPrimary: hex().optional(),
  selected: hex().optional(),
  accent: hex().optional(),
  success: hex().optional(),
  warning: hex().optional(),
  error: hex().optional(),
  info: hex().optional(),
} satisfies Record<(typeof PALETTE_COLORS)[number], z.ZodType>).superRefine((value, context) => {
  if (value.onPrimary !== undefined && value.primary === undefined) {
    context.addIssue({ code: 'custom', path: ['onPrimary'], message: 'onPrimary is the text on primary, so primary is required' });
  }
});

const inkMap = section({ hex: hex(), description: text().optional() });

export const color = section(
  {
    brand: list(brandColor, { min: 1 }).optional(),
    official: list(officialColor).optional(),
    families: list(rampFamily, { min: FAMILY_COUNT, max: FAMILY_COUNT }).optional(),
    neutral: neutral.optional(),
    seeds: seeds.optional(),
    fit: choice(['keep', 'snap', 'strict']).optional(),
    harmony: choice(['monochromatic', 'analogous', 'complementary', 'split-complementary', 'triadic', 'tetradic']).optional(),
    // Which way the harmony turns on the color wheel.
    harmonySide: choice(['clockwise', 'counterclockwise']).optional(),
    ramp,
    ink: kindUnion({ text: hex(), map: inkMap }, 'a hex color, or a map with hex and description').optional(),
    roles: roles.optional(),
    palette: section({ light: palette.optional(), dark: palette.optional() }).optional(),
    // How the colors that the brand states meet wherever they appear together: not at all, one running into the next, or side by side.
    blend: choice(BLENDS).default('none'),
  },
  { removed: { officialCell: NO_EFFECT, chart: NO_EFFECT } },
).superRefine((value, context) => {
  const report = (path: readonly (string | number)[], message: string) => context.addIssue({ code: 'custom', path: [...path], message });
  const explicit = Boolean(value.brand || value.families);
  if (explicit && value.seeds) {
    report(['seeds'], 'color uses both the explicit lists (brand, families) and seeds. Use one of the two ways.');
  }
  const statesPalette = [value.palette?.light, value.palette?.dark].some((theme) => Object.keys(theme ?? {}).length > 0);
  if (value.seeds) {
    if (value.seeds.from === 'keys' && !value.seeds.keys) {
      report(['seeds'], 'seeds.from is "keys", so seeds.keys is required');
    }
    if (value.seeds.from === 'logo' && value.seeds.logo === undefined) {
      report(['seeds'], 'seeds.from is "logo", so seeds.logo is required: the path of an SVG or a PNG');
    }
    const count = value.seeds.keys?.length;
    for (const [role, given] of Object.entries(value.roles ?? {})) {
      if (typeof given !== 'string' || !given.startsWith('seed:') || SEED_ROLES.some((one) => one === role)) {
        continue;
      }
      report(['roles', role], `${role} cannot point at a key color. The roles that can: ${SEED_ROLES.join(', ')}`);
    }
    for (const role of SEED_ROLES) {
      const given = value.roles?.[role];
      if (typeof given !== 'string' || !given.startsWith('seed:')) {
        continue;
      }
      const n = Number(/^seed:(\d+)$/.exec(given)?.[1] ?? 0);
      if (n < 1 || (count !== undefined && n > count)) {
        report(['roles', role], `"${given}" is not a key color. Use seed:1${count === undefined ? '' : ` to seed:${count}`}, or a key color name`);
      }
    }
  } else if (explicit || !statesPalette) {
    for (const key of ['brand', 'families'] as const) {
      if (!value[key]) {
        report([], `missing required key "${key}" in color (or use color.seeds or color.palette instead)`);
      }
    }
    for (const key of ['fit', 'harmony'] as const) {
      if (value[key] !== undefined) {
        report([key], `color.${key} belongs to the derived form and needs color.seeds`);
      }
    }
  }
  if (value.harmonySide !== undefined && value.harmony === undefined) {
    report(['harmonySide'], 'color.harmonySide says which way color.harmony turns, so it needs color.harmony');
  }
  const families = value.families?.map((entry) => entry.name);
  const mustBeFamily = (path: readonly string[], name: string | undefined) => {
    if (name === undefined || !families || families.includes(name)) {
      return;
    }
    const close = nearest(name, families);
    report(path, `"${name}" is not in color.families (${families.join(', ')})${close ? `. Did you mean "${close}"?` : ''}`);
  };
  mustBeFamily(['neutral', 'name'], value.neutral?.name);
  const last = families?.at(-1);
  if (families && last !== undefined && value.neutral?.name !== undefined && families.includes(value.neutral.name) && value.neutral.name !== last) {
    report(['neutral', 'name'], `the neutral family must be the last family, "${last}"`);
  }
  mustBeFamily(['neutral', 'hueFrom'], value.neutral?.hueFrom);
  for (const role of FAMILY_ROLES) {
    mustBeFamily(['roles', role], value.roles?.[role]);
  }
  // A name that two entries share, or that the token files use for something else, would make two tokens of one name.
  value.brand?.forEach((entry, index) => {
    if ((RESERVED_BRAND_NAMES as readonly string[]).includes(entry.name)) {
      report(['brand', index, 'name'], `"${entry.name}" is reserved and cannot be a brand color name`);
    }
  });
  value.families?.forEach((entry, index) => {
    if ((RESERVED_TOKEN_NAMES as readonly string[]).includes(entry.name)) {
      report(['families', index, 'name'], `"${entry.name}" is reserved: the token files use it for a group of tokens`);
    }
  });
  for (const [key, label] of [
    ['brand', 'brand color'],
    ['official', 'official color'],
    ['families', 'family'],
  ] as const) {
    const seen = new Set<string>();
    value[key]?.forEach((entry, index) => {
      if (seen.has(entry.name)) {
        report([key, index, 'name'], `the ${label} name "${entry.name}" is used twice`);
      }
      seen.add(entry.name);
    });
  }
}, whenValid);
