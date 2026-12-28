// Reads the config sections the token engines use (theme, color, signature, type, shape), checks them, and
// returns one normalized object. Every problem stops the build with the config path of the bad value.
import { surfaceOn } from './complete-palette.ts';
import { statedPaletteSchema } from './stated-colors.ts';
import { z } from 'zod';
import { BLENDS, RESERVED_TOKEN_NAMES } from '../../config/names.ts';
import { CATEGORIES } from '../../config/categories.ts';
import { iconSetOf } from '../../config/icon-styles.ts';
import { iconSetsOf } from './icon-sets.ts';
import type { Config } from '../../config/schema.ts';
import { parsed } from '../../pipeline/schemas.ts';
import { known } from '../../pipeline/known.ts';
import { hexToRgb } from './color.ts';
import { rampStyleSchema } from './ramps.ts';
import type { Registry } from './registry.ts';
import { stockFileName } from '../../pipeline/stock-file-name.ts';

/** A brand color, or a color kept as a record, in the normalized config: its name and hex, and the words it gives. */
export const brandColorSchema = z
  .object({
    name: z.string(),
    hex: z.string(),
    description: z.string().optional(),
    label: z.string().optional(),
  })
  .readonly();
type BrandColor = z.infer<typeof brandColorSchema>;

/** How the colors that the brand states meet. */
export const bandStyleSchema = z.enum(BLENDS);
export type BandStyle = z.infer<typeof bandStyleSchema>;

/** The brand band in the normalized config: how its colors meet, and the brand colors it has. It has none when the colors do not meet. */
export const bandSchema = z
  .object({ style: bandStyleSchema, stops: z.array(z.object({ hex: z.string(), name: z.string() }).readonly()).readonly() })
  .readonly();

/** The near-black of the brand in the normalized config, or nothing when the brand has none. */
export const inkSchema = z.object({ hex: z.string(), inBrand: z.boolean(), description: z.string().optional() }).readonly().nullable();

const tintSchema = z.enum(['none', 'low', 'medium']);

/** The neutral family in the normalized config: its name, and where its hue comes from (a family, or a hex). */
export const neutralSchema = z
  .object({ name: z.string(), hueFrom: z.string().optional(), hueHex: z.string().optional(), tint: tintSchema })
  .readonly();

/** A color family: the name of the template for its position, its own name, and where its colors come from. */
const familySchema = z.object({ tpl: z.string(), name: z.string(), anchor: z.string().optional(), brandHex: z.string().optional() }).readonly();
type Family = z.infer<typeof familySchema>;

/** The family of each role in the normalized config, and what follows from the colors that the brand states. */
export const rolesSchema = z
  .object({
    primary: z.string(),
    error: z.string(),
    visited: z.string(),
    success: z.string(),
    warning: z.string(),
    accent: z.string(),
    info: z.string(),
    neutral: z.string(),
    // The near-black of the brand, when it states one, is the color of brand surfaces, of the dark page and of shadows.
    dark: z.enum(['ink', 'none']),
    // The fill of the main action.
    primaryAction: z.enum(['solid', 'gradient']),
    // A brand that states an accent color has a second filled action.
    accentAction: z.enum(['none', 'solid']),
    // Fine lines are too thin to draw a switch with, so its track is filled.
    track: z.enum(['filled', 'outlined']),
    // A card needs no border when its color sets it apart from the page.
    cards: z.enum(['filled', 'outlined']),
    // Round corners leave no room for a straight edge at the start of an item.
    edge: z.enum(['bar', 'none']),
  })
  .readonly();

const categorySchema = z.enum(CATEGORIES);

/** A font family of builder/stock/fonts.json. */
const fontEntrySchema = z.object({
  category: categorySchema,
  system: z.boolean().optional(),
  weights: z.array(z.number()).min(1).readonly(),
  italics: z.boolean(),
  license: z.string(),
  css2: z.string().optional(),
  fallback: z.array(z.string()).readonly(),
  tested: z.boolean(),
});

/** builder/stock/fonts.json: the font families, the word for each category, and what each role is for. */
const fontRegistrySchema = z
  .object({
    note: z.string(),
    categoryWords: z.record(z.string(), z.string()).readonly(),
    roleUse: z.record(z.string(), z.string()).readonly(),
    families: z.record(z.string(), fontEntrySchema.readonly()).readonly(),
  })
  .readonly();
type FontRegistry = z.infer<typeof fontRegistrySchema>;

/** A font of a role: its family, with what the registry says of it. */
const fontSchema = fontEntrySchema.extend({ family: z.string() }).readonly();
type Font = z.infer<typeof fontSchema>;

/** The type section in the normalized config: the registry, the font of each role, and the icon set. */
export const typeSchema = z
  .object({ registry: fontRegistrySchema, display: fontSchema, text: fontSchema, mono: fontSchema, iconStyle: z.string() })
  .readonly();

/** The elevation of the shape section. */
export const elevationNameSchema = z.enum(['flat', 'soft', 'layered']);

/** How thick the lines of the shape section are. */
export const linesNameSchema = z.enum(['fine', 'regular', 'strong']);

/** The shape section in the normalized config: the steps it chose. */
export const shapeSchema = z
  .object({
    corners: z.number(),
    lines: linesNameSchema,
    elevation: elevationNameSchema,
  })
  .readonly();

const themeSchema = z.object({ default: z.enum(['dark', 'light']) }).readonly();

/** What the token engines read of a config, after every default is filled in and every value is checked. */
export const normalizedConfigSchema = z
  .object({
    prefix: z.string(),
    templatePrefix: z.string(),
    brandName: z.string().optional(),
    theme: themeSchema,
    brand: z.array(brandColorSchema).readonly(),
    official: z.array(brandColorSchema).readonly(),
    families: z.array(familySchema).readonly(),
    neutral: neutralSchema,
    ramp: rampStyleSchema,
    ink: inkSchema,
    roles: rolesSchema,
    // The exact colors that the brand states for each theme.
    palette: z.object({ light: statedPaletteSchema, dark: statedPaletteSchema }).readonly(),
    band: bandSchema,
    type: typeSchema,
    shape: shapeSchema,
    notes: z.array(z.string()),
  })
  .readonly();
export type NormalizedConfig = z.infer<typeof normalizedConfigSchema>;

/** What normalizeConfig takes besides the config: the prefix of the system (the config's own when none is given), and the prefix the template is written with (the default of the system's), and the names of the brand colors that the brand states itself (all of them when not given). */
export const configContextSchema = z.object({
  prefix: z.string().optional(),
  templatePrefix: z.string(),
  stated: z.array(z.string()).readonly().optional(),
});
type ConfigContext = z.infer<typeof configContextSchema>;

// The template names its 8 ramp families by position. A brand may name them differently.
export const TEMPLATE_FAMILIES = ['blue', 'red', 'purple', 'green', 'yellow', 'pink', 'cyan', 'slate'] as const;
// The default role of the family at each position. The neutral family is the last one.
export const ROLE_BY_POSITION = ['primary', 'error', 'visited', 'success', 'warning', 'accent', 'info'] as const;
export const ROLES = [...ROLE_BY_POSITION, 'neutral'] as const;

// The names of groups in the token files, which no color family may be named. The config schema refuses them too, and keeps the list (config/names.ts).
export const RESERVED = new Set<string>(RESERVED_TOKEN_NAMES);
// The most colors that the band can have.
const MOST_BAND_STOPS = 6;
const SHAPE_DEFAULTS = { corners: 4, lines: 'regular', elevation: 'soft' } as const;
const DERIVED_KEYS = ['seeds', 'fit', 'harmony'] as const;

function fail(path: string, message: string): never {
  throw new Error(`config.${path}: ${message}`);
}

function isObject<Value>(value: Value): value is Extract<Value, object> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function isList<Item>(value: readonly Item[] | undefined): value is readonly Item[] {
  return Array.isArray(value);
}

// The family at a position of the list. The list has 8 families once normalizeFamilies has checked it.
function familyAt(families: readonly Family[], position: number): Family {
  return known(families[position], `color.families: there is no family at position ${position}`);
}

function normalizeHex(value: string | undefined, path: string): string {
  if (typeof value !== 'string' || !/^#[0-9a-fA-F]{6}$/.test(value)) {
    fail(path, `expected a 6-digit hex color such as #0052D8, got ${JSON.stringify(value)}`);
  }
  hexToRgb(value);
  return value.toUpperCase();
}

function pick<Allowed extends string>(value: Allowed | null | undefined, path: string, fallback: Allowed, notes: string[]): Allowed {
  if (value === undefined || value === null) {
    notes.push(`${path} is not set. The builder used ${JSON.stringify(fallback)}.`);
    return fallback;
  }
  return value;
}

function normalizeColorList(list: readonly BrandColor[] | undefined, path: string, reserved: readonly string[] = []): BrandColor[] {
  if (list === undefined) {
    return [];
  }
  const seen = new Set<string>();
  return list.map((entry, i) => {
    const at = `${path}[${i}]`;
    if (typeof entry.name !== 'string' || !/^[a-z][a-z0-9-]*$/.test(entry.name)) {
      fail(`${at}.name`, 'expected a lower case name');
    }
    if (seen.has(entry.name)) {
      fail(`${at}.name`, `duplicate name ${entry.name}`);
    }
    if (reserved.includes(entry.name)) {
      fail(`${at}.name`, `${entry.name} is a reserved token group name`);
    }
    seen.add(entry.name);
    return {
      name: entry.name,
      hex: normalizeHex(entry.hex, `${at}.hex`),
      description: entry.description,
      label: entry.label,
    };
  });
}

function normalizeFamilies(color: Config['color'], brand: readonly BrandColor[]): Family[] {
  const list = color.families;
  if (!isList(list) || list.length !== 8) {
    fail('color.families', `expected a list of 8 families, got ${isList(list) ? list.length : typeof list}`);
  }
  const names = new Set<string>();
  return list.map((entry, i) => {
    const at = `color.families[${i}]`;
    if (!/^[a-z][a-z0-9]*$/.test(entry.name)) {
      fail(`${at}.name`, 'expected a lower case name of letters and digits');
    }
    if (RESERVED.has(entry.name)) {
      fail(`${at}.name`, `${entry.name} is a reserved token name`);
    }
    if (names.has(entry.name)) {
      fail(`${at}.name`, `duplicate family ${entry.name}`);
    }
    names.add(entry.name);
    const anchor = entry.anchor === undefined ? undefined : normalizeHex(entry.anchor, `${at}.anchor`);
    return {
      tpl: known(TEMPLATE_FAMILIES[i], `color.families: there is no template family at position ${i}`),
      name: entry.name,
      anchor,
      brandHex: brand.find((b) => b.name === entry.name)?.hex,
    };
  });
}

function normalizeNeutral(color: Config['color'], families: readonly Family[]): z.infer<typeof neutralSchema> {
  const n = color.neutral;
  if (!isObject(n)) {
    fail('color.neutral', 'expected a mapping with name, hueFrom, and tint');
  }
  const names = families.map((f) => f.name);
  const last = familyAt(families, 7).name;
  if (n.name !== last) {
    fail('color.neutral.name', `must be the last family, ${last}. Got ${JSON.stringify(n.name)}`);
  }
  if (n.hueHex === undefined && (n.hueFrom === undefined || !names.includes(n.hueFrom))) {
    fail('color.neutral.hueFrom', `expected one of the families: ${names.join(', ')}`);
  }
  const tint = tintSchema.safeParse(n.tint);
  if (!tint.success) {
    fail('color.neutral.tint', 'expected "none", "low", or "medium"');
  }
  const hueHex = n.hueHex === undefined ? undefined : normalizeHex(n.hueHex, 'color.neutral.hueHex');
  return { name: n.name, hueFrom: n.hueFrom, hueHex, tint: tint.data };
}

function roleFamilies(
  roles: Config['color']['roles'],
  families: readonly Family[],
): Omit<z.infer<typeof rolesSchema>, 'dark' | 'primaryAction' | 'accentAction' | 'track' | 'cards' | 'edge'> {
  const names = families.map((f) => f.name);
  const family = (role: (typeof ROLE_BY_POSITION)[number], position: number): string => {
    const given = roles?.[role];
    if (given !== undefined && !names.includes(given)) {
      fail(`color.roles.${role}`, `expected one of the families: ${names.join(', ')}`);
    }
    return given ?? familyAt(families, position).name;
  };
  return {
    primary: family('primary', 0),
    error: family('error', 1),
    visited: family('visited', 2),
    success: family('success', 3),
    warning: family('warning', 4),
    accent: family('accent', 5),
    info: family('info', 6),
    neutral: familyAt(families, 7).name,
  };
}

// What follows from the colors that the brand states: no setting names a surface or a button.
function normalizeRoles(
  color: Config['color'],
  families: readonly Family[],
  stated: readonly BrandColor[],
): Omit<z.infer<typeof rolesSchema>, 'track' | 'cards' | 'edge'> {
  const named = roleFamilies(isObject(color.roles) ? color.roles : undefined, families);
  const states = (name: string): boolean => stated.some((one) => one.name === name);
  return {
    ...named,
    dark: color.ink !== undefined || states('ink') ? 'ink' : 'none',
    primaryAction: color.blend === 'gradient' ? 'gradient' : 'solid',
    accentAction: states(named.accent) ? 'solid' : 'none',
  };
}

function normalizeInk(color: Config['color'], brand: readonly BrandColor[]): z.infer<typeof inkSchema> {
  const inBrand = brand.find((b) => b.name === 'ink');
  if (inBrand) {
    return { hex: inBrand.hex, inBrand: true };
  }
  if (color.ink === undefined) {
    return null;
  }
  const hex = isObject(color.ink) ? color.ink.hex : color.ink;
  return { hex: normalizeHex(hex, 'color.ink'), inBrand: false, description: isObject(color.ink) ? color.ink.description : undefined };
}

const normalizePalette = (color: Config['color'], mode: 'light' | 'dark'): z.infer<typeof statedPaletteSchema> =>
  statedPaletteSchema.parse(
    Object.fromEntries(Object.entries(color.palette?.[mode] ?? {}).map(([name, hex]) => [name, normalizeHex(hex, `color.palette.${mode}.${name}`)])),
  );

const normalizeBand = (blend: BandStyle, stated: readonly BrandColor[]): z.infer<typeof bandSchema> => ({
  style: blend,
  stops: blend === 'none' ? [] : stated.slice(0, MOST_BAND_STOPS).map(({ hex, name }) => ({ hex, name })),
});

function normalizeFont(spec: Config['type']['headings'], role: 'headings' | 'body' | 'plain', registry: FontRegistry, notes: string[]): Font {
  const at = `type.${role}`;
  let family = spec.family;
  if (family === undefined) {
    family = Object.entries(registry.families).find(([, f]) => f.tested && f.category === spec.category)?.[0];
    if (!family) {
      fail(at, `no tested family has the category ${JSON.stringify(spec.category)}`);
    }
    notes.push(`${at}.family is not set. The builder took ${family}, the first tested family in ${spec.category}.`);
  }
  const entry = registry.families[family];
  if (!entry) {
    fail(`${at}.family`, `${JSON.stringify(family)} is not in the font registry. Families: ${Object.keys(registry.families).join(', ')}`);
  }
  if (spec.category !== undefined && spec.category !== entry.category) {
    fail(`${at}.category`, `${family} is ${entry.category}, not ${spec.category}`);
  }
  if (role === 'plain' && entry.category !== 'mono') {
    fail(at, `the plain role needs a mono family. ${family} is ${entry.category}`);
  }
  // A mono family may set headings: some brands use fixed-width type for them. Body text in mono reads badly, so the
  // body role still refuses it.
  if (role === 'body' && entry.category === 'mono') {
    fail(at, `${family} is a mono family and cannot serve the ${role} role`);
  }
  return { family, ...entry };
}

function normalizeType(type: Config['type'], notes: string[], stock: Registry): z.infer<typeof typeSchema> {
  const registry = parsed(fontRegistrySchema, stock.json('fonts.json'), stockFileName('fonts.json'));
  const text = normalizeFont(type.body, 'body', registry, notes);
  // The icons follow the typeface of the text, unless the brand names another set.
  const sets = iconSetsOf(stock);
  const iconStyle = type.iconStyle ?? iconSetOf(text.category, sets);
  const { names } = sets;
  if (!names.includes(iconStyle)) {
    fail('type.iconStyle', `expected one of ${names.join(', ')}, got ${JSON.stringify(iconStyle)}`);
  }
  // The names on the left are those of the tokens, such as font.family.display.
  return {
    registry,
    display: normalizeFont(type.headings, 'headings', registry, notes),
    text,
    mono: normalizeFont(type.plain, 'plain', registry, notes),
    iconStyle,
  };
}

function normalizeCorners(shape: NonNullable<Config['shape']>, notes: string[]): number {
  const corners = shape.corners === undefined ? undefined : Number(shape.corners);
  if (corners === undefined) {
    notes.push(`shape.corners is not set. The builder used ${SHAPE_DEFAULTS.corners}.`);
  }
  return corners ?? SHAPE_DEFAULTS.corners;
}

function normalizeShape(shape: NonNullable<Config['shape']>, notes: string[]): z.infer<typeof shapeSchema> {
  return {
    corners: normalizeCorners(shape, notes),
    lines: pick(shape.lines, 'shape.lines', SHAPE_DEFAULTS.lines, notes),
    elevation: pick(shape.elevation, 'shape.elevation', SHAPE_DEFAULTS.elevation, notes),
  };
}

function checkPrefix(prefix: string): string {
  if (!/^[a-z]{2,4}$/.test(prefix)) {
    throw new Error(`prefix: expected 2 to 4 lower case letters, got ${JSON.stringify(prefix)}`);
  }
  return prefix;
}

// generateTokens turns the derived form into the explicit form before this module sees the config.
function rejectDerivedForm(color: Config['color']): void {
  const found = DERIVED_KEYS.filter((k) => color[k] !== undefined);
  if (found[0] !== undefined) {
    fail(`color.${found[0]}`, 'the derived form must be turned into the explicit form first (deriveExplicit)');
  }
}

// From this size of corner on, a straight edge would bend around the corner.
const ROUND = 12;

const rolesOfLook = (color: Config['color'], shape: z.infer<typeof shapeSchema>): Pick<z.infer<typeof rolesSchema>, 'track' | 'cards' | 'edge'> => {
  const isFine = shape.lines === 'fine';
  const { page, surface } = color.palette?.light ?? {};
  const standsOut = page !== undefined && (surface ?? surfaceOn(page)).toUpperCase() !== page.toUpperCase();
  return {
    track: isFine ? 'filled' : 'outlined',
    cards: isFine && standsOut ? 'filled' : 'outlined',
    edge: shape.corners >= ROUND ? 'none' : 'bar',
  };
};

export function normalizeConfig(config: Config, context: ConfigContext, stock: Registry): NormalizedConfig {
  const notes: string[] = [];
  const color = config.color;
  rejectDerivedForm(color);
  const theme = config.theme;
  const brand = normalizeColorList(color.brand, 'color.brand', ['spectrum', 'official']);
  if (brand.length === 0) {
    fail('color.brand', 'expected at least one brand color');
  }
  const stated = brand.filter(({ name }) => context.stated?.includes(name) ?? true);
  const families = normalizeFamilies(color, brand);
  for (const f of families.slice(0, 7)) {
    if (!f.anchor && !f.brandHex) {
      fail('color.families', `family ${f.name} has no anchor and no brand color of that name`);
    }
  }
  const type = normalizeType(config.type, notes, stock);
  const shape = normalizeShape(config.shape, notes);
  return {
    prefix: checkPrefix(context.prefix ?? config.prefix),
    templatePrefix: context.templatePrefix,
    brandName: config.name,
    theme: { default: theme.default },
    brand,
    official: normalizeColorList(color.official, 'color.official'),
    families,
    neutral: normalizeNeutral(color, families),
    ramp: color.ramp,
    ink: normalizeInk(color, brand),
    roles: { ...normalizeRoles(color, families, stated), ...rolesOfLook(color, shape) },
    palette: { light: normalizePalette(color, 'light'), dark: normalizePalette(color, 'dark') },
    band: normalizeBand(color.blend, stated),
    type,
    shape,
    notes,
  };
}
