// Reads the config sections the token engines use (theme, color, signature, type, shape), checks them, and
// returns one normalized object. Every problem stops the build with the config path of the bad value.
import { z } from 'zod';
import { RESERVED_TOKEN_NAMES } from '../../config/names.ts';
import { CATEGORIES } from '../../config/categories.ts';
import { iconSetOf } from '../../config/icon-styles.ts';
import { iconSetsOf } from './icon-sets.ts';
import type { Config } from '../../config/schema.ts';
import { parsed } from '../../pipeline/schemas.ts';
import { hexToRgb } from './color.ts';
import type { Registry } from './registry.ts';
import { stockFileName } from '../../pipeline/stock-folder.ts';

/** A brand color, or a color kept as a record, in the normalized config: its name and hex, and the words it gives. */
export const brandColorSchema = z
  .object({
    name: z.string(),
    hex: z.string(),
    description: z.string().optional(),
    label: z.string().optional(),
    title: z.string().optional(),
    role: z.string().optional(),
    summary: z.string().optional(),
  })
  .readonly();
type BrandColor = z.infer<typeof brandColorSchema>;

/** The look of the brand band. */
export const bandStyleSchema = z.enum(['gradient', 'stripes', 'none']);
export type BandStyle = z.infer<typeof bandStyleSchema>;

/** The brand band in the normalized config: its stops, each a hex, with the brand color it points to when it does. */
export const bandSchema = z
  .object({
    name: z.string(),
    style: bandStyleSchema,
    stops: z.array(z.object({ hex: z.string(), ref: z.string().optional(), name: z.string().optional() }).readonly()).readonly(),
    description: z.string().optional(),
    note: z.string().optional(),
  })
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

const brandSurfaceSchema = z.enum(['ink', 'primary']);
const darkCanvasSchema = z.enum(['ink', 'neutral']);
const primaryActionSchema = z.enum(['solid', 'gradient', 'bright']);
const accentActionSchema = z.enum(['none', 'solid']);

/** The family of each role in the normalized config, and the options of the color roles. */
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
    brandSurface: brandSurfaceSchema,
    darkCanvas: darkCanvasSchema,
    primaryAction: primaryActionSchema,
    accentAction: accentActionSchema,
    gradientEnd: z.string(),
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
    containers: z.enum(['same', 'rounder']),
    badges: z.enum(['pill', 'same']),
    elevation: elevationNameSchema,
    shadowColor: z.enum(['ink', 'neutral']),
  })
  .readonly();

const themeSchema = z.object({ default: z.enum(['dark', 'light']) }).readonly();
const compatSchema = z.object({ fontSizeOrder: z.enum(['ascending', 'trailing']) }).readonly();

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
    ink: inkSchema,
    roles: rolesSchema,
    band: bandSchema,
    type: typeSchema,
    compat: compatSchema,
    shape: shapeSchema,
    notes: z.array(z.string()),
  })
  .readonly();
export type NormalizedConfig = z.infer<typeof normalizedConfigSchema>;

/** What normalizeConfig takes besides the config: the prefix of the system (the config's own when none is given), and the prefix the template is written with (the default of the system's). */
export const configContextSchema = z.object({ prefix: z.string().optional(), templatePrefix: z.string() });
type ConfigContext = z.infer<typeof configContextSchema>;

// The template names its 8 ramp families by position. A brand may name them differently.
export const TEMPLATE_FAMILIES = ['blue', 'red', 'purple', 'green', 'yellow', 'pink', 'cyan', 'slate'] as const;
// The default role of the family at each position. The neutral family is the last one.
export const ROLE_BY_POSITION = ['primary', 'error', 'visited', 'success', 'warning', 'accent', 'info'] as const;
export const ROLES = [...ROLE_BY_POSITION, 'neutral'] as const;

// The names of groups in the token files, which no color family may be named. The config schema refuses them too, and keeps the list (config/names.ts).
export const RESERVED = new Set<string>(RESERVED_TOKEN_NAMES);
const CORNERS = [0, 2, 4, 8, 12, 16, 24];
const DEFAULTS = { brandSurface: 'primary', darkCanvas: 'neutral', primaryAction: 'solid' } as const;
const SHAPE_DEFAULTS = { corners: 4, lines: 'regular', containers: 'same', badges: 'pill', elevation: 'soft', shadowColor: 'neutral' } as const;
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

function section<Value>(value: Value, name: string): Extract<Value, object> {
  if (!isObject(value)) {
    fail(name, 'this section is required and must be a mapping');
  }
  return value;
}

// The family at a position of the list. The list has 8 families once normalizeFamilies has checked it.
function familyAt(families: readonly Family[], position: number): Family {
  const family = families[position];
  if (family === undefined) {
    throw new Error(`color.families: there is no family at position ${position}`);
  }
  return family;
}

function templateFamily(position: number): string {
  const name = TEMPLATE_FAMILIES[position];
  if (name === undefined) {
    throw new Error(`color.families: there is no template family at position ${position}`);
  }
  return name;
}

function normalizeHex(value: string | undefined, path: string): string {
  if (typeof value !== 'string' || !/^#[0-9a-fA-F]{6}$/.test(value)) {
    fail(path, `expected a 6-digit hex color such as #0052D8, got ${JSON.stringify(value)}`);
  }
  hexToRgb(value);
  return value.toUpperCase();
}

function pick<Allowed extends string>(
  value: string | null | undefined,
  allowed: readonly Allowed[],
  path: string,
  fallback: Allowed,
  notes: string[],
): Allowed {
  if (value === undefined || value === null) {
    notes.push(`${path} is not set. The builder used ${JSON.stringify(fallback)}.`);
    return fallback;
  }
  const found = allowed.find((option) => option === value);
  if (found === undefined) {
    fail(path, `expected one of ${allowed.map((a) => JSON.stringify(a)).join(', ')}, got ${JSON.stringify(value)}`);
  }
  return found;
}

function normalizeColorList(list: readonly BrandColor[] | undefined, path: string, reserved: readonly string[] = []): BrandColor[] {
  if (list === undefined) {
    return [];
  }
  if (!isList(list)) {
    fail(path, 'expected a list');
  }
  const seen = new Set<string>();
  return list.map((entry, i) => {
    const at = `${path}[${i}]`;
    if (!isObject(entry)) {
      fail(at, 'expected a mapping with name and hex');
    }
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
      title: entry.title,
      role: entry.role,
      summary: entry.summary,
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
    if (!isObject(entry) || typeof entry.name !== 'string') {
      fail(at, 'expected a mapping with a name');
    }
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
    return { tpl: templateFamily(i), name: entry.name, anchor, brandHex: brand.find((b) => b.name === entry.name)?.hex };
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
): Omit<z.infer<typeof rolesSchema>, 'brandSurface' | 'darkCanvas' | 'primaryAction' | 'accentAction' | 'gradientEnd'> {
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

function normalizeRoles(color: Config['color'], families: readonly Family[], notes: string[]): z.infer<typeof rolesSchema> {
  const roles = isObject(color.roles) ? color.roles : undefined;
  const named = roleFamilies(roles, families);
  const choices = {
    brandSurface: pick(roles?.brandSurface, brandSurfaceSchema.options, 'color.roles.brandSurface', DEFAULTS.brandSurface, notes),
    darkCanvas: pick(roles?.darkCanvas, darkCanvasSchema.options, 'color.roles.darkCanvas', DEFAULTS.darkCanvas, notes),
    primaryAction: pick(roles?.primaryAction, primaryActionSchema.options, 'color.roles.primaryAction', DEFAULTS.primaryAction, notes),
    // The accent action is a second filled button. A brand turns it on. Left out, there is none, with no note.
    accentAction:
      roles?.accentAction === undefined ? 'none' : pick(roles.accentAction, accentActionSchema.options, 'color.roles.accentAction', 'none', notes),
  } as const;
  const end = roles?.gradientEnd;
  if (end !== undefined && !families.some((f) => f.name === end)) {
    fail('color.roles.gradientEnd', `expected one of the families: ${families.map((f) => f.name).join(', ')}`);
  }
  return { ...named, ...choices, gradientEnd: end ?? named.info };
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

type Stop = NonNullable<NonNullable<Config['signature']>['band']>['stops'];

function normalizeStop(stop: NonNullable<Stop>[number], i: number, brand: readonly BrandColor[]): z.infer<typeof bandSchema>['stops'][number] {
  const at = `signature.band.stops[${i}]`;
  if (typeof stop === 'string' && stop.startsWith('brand:')) {
    const name = stop.slice(6);
    const found = brand.find((b) => b.name === name);
    if (!found) {
      fail(at, `${stop} does not name a color in color.brand`);
    }
    return { ref: name, hex: found.hex, name };
  }
  if (typeof stop === 'string') {
    return { hex: normalizeHex(stop, at) };
  }
  if (isObject(stop)) {
    return { hex: normalizeHex(stop.hex, `${at}.hex`), name: stop.name };
  }
  return fail(at, 'expected a hex, brand:<name>, or a mapping with hex and name');
}

function normalizeBand(signature: NonNullable<Config['signature']>, brand: readonly BrandColor[]): z.infer<typeof bandSchema> {
  const band = signature.band;
  if (!isObject(band)) {
    fail('signature.band', 'expected a mapping with style and stops');
  }
  const style = bandStyleSchema.safeParse(band.style);
  if (!style.success) {
    fail('signature.band.style', 'expected "gradient", "stripes", or "none"');
  }
  if (style.data === 'none') {
    return { name: band.name ?? 'brand band', style: 'none', stops: [] };
  }
  if (!isList(band.stops) || band.stops.length < 1 || band.stops.length > 6) {
    fail('signature.band.stops', 'expected 1 to 6 stops');
  }
  return {
    name: band.name ?? 'brand band',
    style: style.data,
    stops: band.stops.map((s, i) => normalizeStop(s, i, brand)),
    description: band.description,
    note: band.note,
  };
}

function normalizeFont(spec: Config['type']['display'], role: 'display' | 'text' | 'mono', registry: FontRegistry, notes: string[]): Font {
  const at = `type.${role}`;
  if (!isObject(spec)) {
    fail(at, 'expected a mapping with category and family');
  }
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
  if (role === 'mono' && entry.category !== 'mono') {
    fail(at, `the mono role needs a mono family. ${family} is ${entry.category}`);
  }
  // A mono family may set headings: some brands use fixed-width display type. Body text in mono reads badly, so the
  // text role still refuses it.
  if (role === 'text' && entry.category === 'mono') {
    fail(at, `${family} is a mono family and cannot serve the ${role} role`);
  }
  return { family, ...entry };
}

function normalizeType(type: Config['type'], notes: string[], stock: Registry): z.infer<typeof typeSchema> {
  const registry = parsed(fontRegistrySchema, stock.json('fonts.json'), stockFileName('fonts.json'));
  if (Object.entries(type).some(([key, value]) => key === 'sizeScaleOrder' && value !== undefined)) {
    fail('type.sizeScaleOrder', 'moved to compat.fontSizeOrder');
  }
  const text = normalizeFont(type.text, 'text', registry, notes);
  // The icons follow the typeface of the text, unless the brand names another set.
  const sets = iconSetsOf(stock);
  const iconStyle = type.iconStyle ?? iconSetOf(text.category, sets);
  const { names } = sets;
  if (!names.includes(iconStyle)) {
    fail('type.iconStyle', `expected one of ${names.join(', ')}, got ${JSON.stringify(iconStyle)}`);
  }
  return {
    registry,
    display: normalizeFont(type.display, 'display', registry, notes),
    text,
    mono: normalizeFont(type.mono, 'mono', registry, notes),
    iconStyle,
  };
}

// Settings that exist only to reproduce a reference file byte for byte.
function normalizeCompat(compat: Config['compat'] = {}): z.infer<typeof compatSchema> {
  if (!isObject(compat)) {
    fail('compat', 'expected a mapping');
  }
  const fontSizeOrder = compat.fontSizeOrder ?? 'ascending';
  if (!['ascending', 'trailing'].includes(fontSizeOrder)) {
    fail('compat.fontSizeOrder', 'expected "ascending" or "trailing"');
  }
  return { fontSizeOrder };
}

function normalizeCorners(shape: NonNullable<Config['shape']>, notes: string[]): number {
  const corners = shape.corners === undefined ? undefined : Number(shape.corners);
  if (corners !== undefined && !CORNERS.includes(corners)) {
    fail('shape.corners', `expected one of ${CORNERS.join(', ')}`);
  }
  if (corners === undefined) {
    notes.push(`shape.corners is not set. The builder used ${SHAPE_DEFAULTS.corners}.`);
  }
  return corners ?? SHAPE_DEFAULTS.corners;
}

function normalizeShape(shape: NonNullable<Config['shape']>, notes: string[]): z.infer<typeof shapeSchema> {
  return {
    corners: normalizeCorners(shape, notes),
    lines: pick(shape.lines, linesNameSchema.options, 'shape.lines', SHAPE_DEFAULTS.lines, notes),
    containers: pick(shape.containers, ['same', 'rounder'], 'shape.containers', SHAPE_DEFAULTS.containers, notes),
    badges: pick(shape.badges, ['pill', 'same'], 'shape.badges', SHAPE_DEFAULTS.badges, notes),
    elevation: pick(shape.elevation, elevationNameSchema.options, 'shape.elevation', SHAPE_DEFAULTS.elevation, notes),
    shadowColor: pick(shape.shadowColor, ['ink', 'neutral'], 'shape.shadowColor', SHAPE_DEFAULTS.shadowColor, notes),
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

export function normalizeConfig(config: Config, context: ConfigContext, stock: Registry): NormalizedConfig {
  if (!isObject(config)) {
    throw new Error('config: expected a mapping');
  }
  const notes: string[] = [];
  const color = section(config.color, 'color');
  rejectDerivedForm(color);
  const theme = section(config.theme, 'theme');
  if (!['dark', 'light'].includes(theme.default)) {
    fail('theme.default', 'expected "dark" or "light"');
  }
  const brand = normalizeColorList(color.brand, 'color.brand', ['spectrum', 'official']);
  if (brand.length === 0) {
    fail('color.brand', 'expected at least one brand color');
  }
  const families = normalizeFamilies(color, brand);
  for (const f of families.slice(0, 7)) {
    if (!f.anchor && !f.brandHex) {
      fail('color.families', `family ${f.name} has no anchor and no brand color of that name`);
    }
  }
  if ((color.ramp?.chroma ?? 'bell') !== 'bell') {
    fail('color.ramp.chroma', 'only "bell" is built so far');
  }
  if ((color.ramp?.hueDrift ?? 'none') !== 'none') {
    fail('color.ramp.hueDrift', 'only "none" is built so far');
  }
  if ((color.chart ?? 'default') !== 'default') {
    fail('color.chart', 'only "default" is built so far');
  }
  return {
    prefix: checkPrefix(context.prefix ?? config.prefix ?? context.templatePrefix),
    templatePrefix: context.templatePrefix,
    brandName: config.name,
    theme: { default: theme.default },
    brand,
    official: normalizeColorList(color.official, 'color.official'),
    families,
    neutral: normalizeNeutral(color, families),
    ink: normalizeInk(color, brand),
    roles: normalizeRoles(color, families, notes),
    band: normalizeBand(section(config.signature, 'signature'), brand),
    type: normalizeType(section(config.type, 'type'), notes, stock),
    compat: normalizeCompat(config.compat),
    shape: normalizeShape(section(config.shape, 'shape'), notes),
    notes,
  };
}
