// Writes the semantic color files for light and dark from the role table in builder/stock/semantic-roles.json.
// The table names a role and a grade for every token. This module picks the brand-dependent variants and chooses
// the text color on every fill by contrast, so a fill never gets white text by assumption.
import { known } from '../../pipeline/known.ts';
import { z } from 'zod';
import type { Registry } from './registry.ts';
import { stockFileName } from '../../pipeline/stock-file-name.ts';
import { blend, contrast, dtcgColor } from './color.ts';
import { statesOf } from './color-states.ts';
import { completePalette } from './complete-palette.ts';
import { statedColor, statedPaletteSchema } from './stated-colors.ts';
import { ownInk } from './own-ink.ts';
import { GRADES } from './ramps.ts';
import { stopLead } from './descriptions.ts';
import { normalizedConfigSchema } from './config.ts';
import type { NormalizedConfig } from './config.ts';
import { isAlias, setPath } from './tokens.ts';
import { functionOf, parsed } from '../../pipeline/schemas.ts';
import { tokenOf, tokenRolesSchema } from '../../pipeline/token-roles.ts';
import type { TokenRoleName } from '../../pipeline/token-roles.ts';
import { colorValueSchema } from '../../boundaries/token-tree.ts';
import type { Token, TokenTree } from '../../boundaries/token-tree.ts';

const MODES = ['light', 'dark'] as const;
type Mode = (typeof MODES)[number];
const MIN_TEXT = 4.5;
const DARK_NEUTRAL_GRADE = { light: 90, dark: 95 };

/** What the semantic color files read of the palette: the shadow color, and the hex that an alias leads to. */
const paletteSchema = z.object({ shadowHex: z.string(), hexOfAlias: functionOf<(alias: string) => string>() }).readonly();
type Palette = z.infer<typeof paletteSchema>;

/** What the semantic color files read besides the config and the palette: the stock of the template, and its token roles. */
const sourcesSchema = z.object({ stock: z.custom<Registry>(), roles: tokenRolesSchema }).readonly();
type Sources = z.infer<typeof sourcesSchema>;

/** The value of a token: an alias in braces, or a color. */
const valueSchema = z.union([z.string(), colorValueSchema]);
type Value = z.infer<typeof valueSchema>;

/**
 * A value that is the text color on the fills at these token paths, which is chosen by contrast once the fills are known: white or a dark color. The dark color is
 * the dark neutral, or the word that `dark` gives.
 */
const onSchema = z.object({ on: z.array(z.string()).readonly(), dark: z.string().optional() }).readonly();
type OnSpec = z.infer<typeof onSchema>;

/** A value of the role table: a word, the text color on fills, or the words by the option of the roles that a variant names. */
const wordSchema = z.union([z.string(), onSchema]);
const variantSchema = z.object({ variant: z.string() }).catchall(wordSchema).readonly();
const specSchema = z.union([wordSchema, variantSchema]);
type Spec = z.infer<typeof specSchema>;

/** The fills that a value names for its text color. */
const fillsOfWord = (word: string | OnSpec): readonly string[] => (typeof word === 'string' ? [] : word.on);
const fillsOf = (spec: Spec): readonly string[] => {
  if (typeof spec === 'string') {
    return [];
  }
  return 'variant' in spec ? Object.values(spec).flatMap(fillsOfWord) : fillsOfWord(spec);
};

/** The description of a token: a text, or the texts by the option of the roles that a variant names. */
const textVariantSchema = z.object({ variant: z.string() }).catchall(z.string()).readonly();
const descriptionSchema = z.union([z.string(), textVariantSchema]);

/** A token of the role table. */
const entrySchema = z
  .object({
    path: z.string(),
    light: specSchema,
    dark: specSchema,
    // The color of color.palette that this token takes when the brand states it.
    stated: z.string().optional(),
    desc: descriptionSchema,
    descDark: z.string().optional(),
    when: z.record(z.string(), z.string()).readonly().optional(),
  })
  .readonly();
type Entry = z.infer<typeof entrySchema>;

const categoricalSchema = z
  .object({
    group: z.literal('categorical'),
    names: z.array(z.string()).readonly(),
    light: z.string(),
    dark: z.string(),
    desc: z.string(),
    labels: z.string(),
    labelDesc: z.string(),
  })
  .readonly();
const sameSteps = <Step>(group: { readonly light: readonly Step[]; readonly dark: readonly Step[] }): boolean =>
  group.light.length === group.dark.length;
const SAME_STEPS = 'light and dark need the same number of steps';
const sequentialSchema = z
  .object({
    group: z.literal('sequential'),
    roles: z.array(z.string()).readonly(),
    light: z.array(z.number()).readonly(),
    dark: z.array(z.number()).readonly(),
    desc: z.string(),
    descDark: z.string(),
  })
  .refine(sameSteps, SAME_STEPS)
  .readonly();
const divergingSchema = z
  .object({
    group: z.literal('diverging'),
    from: z.string(),
    to: z.string(),
    light: z.array(z.string()).readonly(),
    dark: z.array(z.string()).readonly(),
    desc: z.string(),
  })
  .refine(sameSteps, SAME_STEPS)
  .readonly();
const bandGroupSchema = z.object({ group: z.literal('band') }).readonly();
const groupSchema = z.discriminatedUnion('group', [categoricalSchema, sequentialSchema, divergingSchema, bandGroupSchema]);
type Group = z.infer<typeof groupSchema>;

/** The role table (builder/stock/semantic-roles.json): the tokens and the groups of tokens. */
const registrySchema = z
  .object({ tokens: z.array(z.union([entrySchema, groupSchema])).readonly() })
  .superRefine(({ tokens }, context) => {
    const entries = tokens.filter((token) => 'path' in token);
    const paths = new Set(entries.map((entry) => entry.path));
    for (const entry of entries) {
      for (const fillPath of [entry.light, entry.dark].flatMap(fillsOf)) {
        if (!paths.has(fillPath)) {
          context.addIssue({ code: 'custom', message: `${entry.path} is a text color on ${fillPath}, which is no token of the table` });
        }
      }
    }
  })
  .readonly();

const alphaSchema = z.object({ $value: z.number() });
/** The alphas that the choosers need, from the tokens of them: the backdrop behind modal content, and the tint of an item in each state. */
const opacitySchema = z.object({
  opacity: z.object({ scrim: alphaSchema, state: z.object({ hover: alphaSchema, pressed: alphaSchema }).catchall(alphaSchema) }),
});

/** The family of each role by its letter in the role table. */
const familiesSchema = z
  .object({ n: z.string(), p: z.string(), e: z.string(), v: z.string(), s: z.string(), w: z.string(), a: z.string(), i: z.string() })
  .readonly();

/** What the choosers work with: the config, the palette, the families of the roles, the notes for the report, and the values the choosers have decided. */
const contextSchema = z
  .object({
    cfg: normalizedConfigSchema,
    fam: familiesSchema,
    ramp: functionOf<(role: string, grade: number | string) => string>(),
    inkAlias: z.string(),
    shadowHex: z.string(),
    // The colors that the brand states for each theme, with those that follow from them.
    palettes: z.object({ light: statedPaletteSchema, dark: statedPaletteSchema }).readonly(),
    hexOfAlias: functionOf<(alias: string) => string>(),
    label: z.string(),
    scrimAlpha: z.number(),
    stateAlpha: z.number(),
    alphas: z.object({ hover: z.number(), pressed: z.number() }).readonly(),
    registry: z.custom<Registry>(),
    roles: tokenRolesSchema,
    notes: z.array(z.string()),
    decided: z.record(z.string(), valueSchema),
  })
  .readonly();
type Context = z.infer<typeof contextSchema>;

// The alphas are read from the opacity tokens, so a color and the token it depends on are one fact: the backdrop behind
// modal content, and the strongest tint that any state of an item has.
const OPACITY_FILE = 'tokens/primitive/opacity.tokens.json';
const alphasOf = (registry: Registry) => {
  const { scrim, state } = parsed(opacitySchema, registry.json(OPACITY_FILE), stockFileName(OPACITY_FILE)).opacity;
  const alphas = { hover: state.hover.$value, pressed: state.pressed.$value };
  return { alphas, scrimAlpha: scrim.$value, stateAlpha: Math.max(...Object.values(state).map((alpha) => alpha.$value)) };
};

function listWords(words: readonly string[]): string {
  if (words.length <= 2) {
    return words.join(' and ');
  }
  return `${words.slice(0, -1).join(', ')}, and ${words.at(-1)}`;
}

// Fills the placeholders of a description. A placeholder with no value stays as written, which a test catches.
function fill(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (m: string, key: string) => (key in values ? String(values[key]) : m));
}

// The option that a reference such as roles.primaryAction names, as the config has it.
function optionOf(cfg: NormalizedConfig, reference: string): string | undefined {
  return new Map(Object.entries(cfg.roles)).get(reference.split('.')[1] ?? '');
}

function familyOf(fam: Context['fam'], role: string): string {
  const family = new Map(Object.entries(fam)).get(role);
  if (family === undefined) {
    throw new Error(`Unknown role in the semantic role table: ${role}`);
  }
  return family;
}

function inkLabel(cfg: NormalizedConfig): string {
  const inBrand = cfg.brand.find((b) => b.name === 'ink');
  const fromName = cfg.brandName ? `${cfg.brandName} ink` : 'brand ink';
  return inBrand?.label ?? fromName;
}

// The token that fills a role of the engines, by the roles of the template.
const roleToken = (ctx: Context, name: TokenRoleName): string => tokenOf(ctx.roles, name);

function makeContext(cfg: NormalizedConfig, palette: Palette, from: Sources): Context {
  const { stock: registry, roles } = from;
  const r = cfg.roles;
  const fam = { n: r.neutral, p: r.primary, e: r.error, v: r.visited, s: r.success, w: r.warning, a: r.accent, i: r.info };
  const ramp = (role: string, grade: number | string) => `{color.${familyOf(fam, role)}.${grade}}`;
  const inkAlias = cfg.ink ? '{color.brand.ink}' : ramp('n', 95);
  const hexAt = (grade: number): string => palette.hexOfAlias(ramp('n', grade));
  const [lightText, darkText] = [hexAt(5), hexAt(90)];
  return {
    cfg,
    palettes: {
      light: completePalette(cfg.palette.light, { surface: '#FFFFFF', text: darkText, other: lightText }),
      dark: completePalette(cfg.palette.dark, { surface: darkText, text: lightText, other: darkText }),
    },
    fam,
    ramp,
    inkAlias,
    shadowHex: palette.shadowHex,
    hexOfAlias: palette.hexOfAlias,
    label: inkLabel(cfg),
    ...alphasOf(registry),
    registry,
    roles,
    notes: [],
    decided: {},
  };
}

function darkNeutral(ctx: Context, mode: Mode): string {
  return ctx.ramp('n', DARK_NEUTRAL_GRADE[mode]);
}

// The exact color that the brand states for a token, when it states one.
function statedValue(entry: Entry, mode: Mode, ctx: Context): Value | undefined {
  if (entry.stated === undefined) {
    return undefined;
  }
  const inks = [ctx.hexOfAlias('{color.white}'), ctx.hexOfAlias(darkNeutral(ctx, mode))] as const;
  const hex = statedColor(entry.stated, { palette: ctx.palettes[mode], inks, alphas: ctx.alphas });
  return hex === undefined ? undefined : dtcgColor(hex);
}

// The better of the candidates: the one with the higher lowest contrast across the fills the text sits on.
function pickOn(ctx: Context, candidates: readonly Value[], hexesOfFills: readonly string[]): Value {
  const score = (candidate: Value) => Math.min(...hexesOfFills.map((h) => contrast(hexOf(ctx, candidate), h)));
  return candidates.reduce((best, c) => (score(c) > score(best) ? c : best));
}

// The candidates for text on a fill: white and the dark neutral.
const neutralInks = (ctx: Context, mode: Mode): Value[] => ['{color.white}', darkNeutral(ctx, mode)];

const bestScore = (ctx: Context, mode: Mode, hexesOfFills: readonly string[]): number => {
  const value = pickOn(ctx, neutralInks(ctx, mode), hexesOfFills);
  return Math.min(...hexesOfFills.map((h) => contrast(hexOf(ctx, value), h)));
};

const GRADE_WORD = /^([a-z])\.(\d+)$/;

// The words of the table that stand for one value whatever the config says.
function fixedWord(word: string, ctx: Context): Value | undefined {
  if (isAlias(word)) {
    return word;
  }
  if (word === 'white' || word === 'black') {
    return `{color.${word}}`;
  }
  if (`color.${word}`.startsWith(`${roleToken(ctx, 'engines.chart-colors')}.`)) {
    return `{color.${word}}`;
  }
  if (word === 'black@scrim') {
    return dtcgColor('#000000', ctx.scrimAlpha);
  }
  if (word === '$ink') {
    return ctx.inkAlias;
  }
  if (word === '$scrim') {
    return dtcgColor(ctx.shadowHex, ctx.scrimAlpha);
  }
  return undefined;
}

function resolveWord(word: string, ctx: Context): Value {
  const fixed = fixedWord(word, ctx);
  if (fixed !== undefined) {
    return fixed;
  }
  const [, role, grade] = GRADE_WORD.exec(word) ?? [];
  if (role !== undefined && grade !== undefined) {
    return ctx.ramp(role, grade);
  }
  const decided = Object.hasOwn(ctx.decided, word) ? ctx.decided[word] : undefined;
  if (decided !== undefined) {
    return decided;
  }
  throw new Error(`Unknown value in the semantic role table: ${word}`);
}

const isOn = (spec: Value | OnSpec): spec is OnSpec => typeof spec !== 'string' && 'on' in spec;

// The value of a table entry for the config: a variant takes the words of the option that the config has.
function resolveSpec(spec: Spec, ctx: Context): Value | OnSpec {
  if (typeof spec === 'string') {
    return resolveWord(spec, ctx);
  }
  if (!('variant' in spec)) {
    return spec;
  }
  const chosen = spec[optionOf(ctx.cfg, spec.variant) ?? ''];
  if (chosen === undefined) {
    throw new Error(`The semantic role table has no value for ${spec.variant} as the config has it`);
  }
  return typeof chosen === 'string' ? resolveWord(chosen, ctx) : chosen;
}

const hexOf = (ctx: Context, value: Value): string => (typeof value === 'string' ? ctx.hexOfAlias(value) : value.hex);

// The brand color of a family, when the brand has one.
function brandAliasFor(ctx: Context, role: string): string | null {
  const name = familyOf(ctx.fam, role);
  return ctx.cfg.brand.some((b) => b.name === name) ? `{color.brand.${name}}` : null;
}

// Text on the brand color of the primary family, used as the text and border color of the brand.
function decideBrandText(ctx: Context): string {
  const alias = brandAliasFor(ctx, 'p');
  const fallback = ctx.ramp('p', 60);
  const surfaces = ['{color.white}', ctx.ramp('n', 5)].map((a) => ctx.hexOfAlias(a));
  if (!alias) {
    ctx.notes.push(
      `The brand has no color named ${ctx.fam.p}, so ${roleToken(ctx, 'engines.brand-text')} and ${roleToken(ctx, 'engines.brand-border')} use ${fallback}.`,
    );
    return fallback;
  }
  const worst = Math.min(...surfaces.map((s) => contrast(ctx.hexOfAlias(alias), s)));
  if (worst >= MIN_TEXT) {
    return alias;
  }
  ctx.notes.push(
    `color.brand.${ctx.fam.p} has ${worst.toFixed(2)}:1 against the light surfaces, below ${MIN_TEXT}:1. ${roleToken(ctx, 'engines.brand-text')} and ${roleToken(ctx, 'engines.brand-border')} use ${fallback} instead.`,
  );
  return fallback;
}

function decideBrandFill(ctx: Context): string {
  const alias = brandAliasFor(ctx, 'p');
  const fallback = ctx.ramp('p', 70);
  if (ctx.cfg.roles.dark === 'ink') {
    return fallback;
  }
  if (!alias) {
    ctx.notes.push(`The brand has no color named ${ctx.fam.p}, so ${roleToken(ctx, 'engines.brand-fill')} uses ${fallback}.`);
    return fallback;
  }
  const hex = ctx.hexOfAlias(alias);
  const worst = Math.min(...MODES.map((m) => bestScore(ctx, m, [hex])));
  if (worst >= MIN_TEXT) {
    return alias;
  }
  ctx.notes.push(
    `Neither white nor the dark neutral reaches ${MIN_TEXT}:1 on color.brand.${ctx.fam.p} (best ${worst.toFixed(2)}:1). ${roleToken(ctx, 'engines.brand-fill')} uses ${fallback} instead.`,
  );
  return fallback;
}

// The color that tints an item on the brand background under the pointer, pressed, or selected. The color of the text
// shows on every brand, also on one that is nearly black, and it takes contrast away from the text. Where the text
// would then fall below 4.5:1, the opposite color tints the item, which adds contrast.
function decideBrandTint(ctx: Context, brandFill: string, mode: Mode): string {
  const fillHex = ctx.palettes[mode].brand ?? ctx.hexOfAlias(ctx.cfg.roles.dark === 'ink' ? ctx.inkAlias : brandFill);
  const texts = MODES.map((one) => hexOf(ctx, pickOn(ctx, neutralInks(ctx, one), [fillHex])));
  const white = ctx.hexOfAlias('{color.white}');
  const [own, opposite] = texts.includes(white) ? ['white', 'black'] : ['black', 'white'];
  const tinted = blend(ctx.hexOfAlias(`{color.${own}}`), ctx.stateAlpha, fillHex);
  return `{color.${Math.min(...texts.map((text) => contrast(text, tinted))) >= MIN_TEXT ? own : opposite}}`;
}

// The entry of the table at a token path.
function entryAt(table: ReadonlyMap<string, Entry>, path: string): Entry {
  const entry = table.get(path);
  if (entry === undefined) {
    throw new Error(`The semantic role table has no token ${path}`);
  }
  return entry;
}

// The hex of a state of an action, as the table gives it for a theme. A text color that is chosen by contrast has no hex of its own.
function stateHex(ctx: Context, entry: Entry, mode: Mode): string {
  const value = resolveSpec(entry[mode], ctx);
  if (isOn(value)) {
    throw new Error(`The semantic role table gives ${entry.path} no color of its own`);
  }
  return hexOf(ctx, value);
}

// The brand color of the warning family fills warning actions and solid badges. Its hover and pressed states are
// ramp grades, so the text color must reach 4.5:1 on all three.
function decideWarning(ctx: Context, table: ReadonlyMap<string, Entry>): string {
  const fallback = ctx.ramp('w', 20);
  const alias = brandAliasFor(ctx, 'w');
  if (!alias) {
    ctx.notes.push(`The brand has no color named ${ctx.fam.w}, so warning fills use ${fallback}.`);
    return fallback;
  }
  const state = (mode: Mode, name: string) => stateHex(ctx, entryAt(table, `${roleToken(ctx, 'engines.warning-actions')}.${name}`), mode);
  const worst = Math.min(
    ...MODES.map((m) => bestScore(ctx, m, [ctx.hexOfAlias(alias), state(m, 'background-hover'), state(m, 'background-pressed')])),
  );
  if (worst >= MIN_TEXT) {
    return alias;
  }
  ctx.notes.push(
    `Text on color.brand.${ctx.fam.w} and its hover and pressed grades reaches only ${worst.toFixed(2)}:1, below ${MIN_TEXT}:1. Warning fills use ${fallback} instead.`,
  );
  return fallback;
}

// Each series color, and the color of a label inside a fill of it. A label is small text, so it needs 4.5:1 on its fill. White and black are the candidates: their
// contrasts on any one color multiply to 21, so the better of the two reaches 4.58:1 or more on every fill. The dark neutral is lighter than black and does not.
function categoricalEntries(group: z.infer<typeof categoricalSchema>, ctx: Context): Entry[] {
  const root = roleToken(ctx, 'engines.dataviz');
  const fills = group.names.map((name, i) => ({
    path: `${root}.${group.group}.${i + 1}`,
    light: group.light.replace('{name}', name),
    dark: group.dark.replace('{name}', name),
    desc: fill(group.desc, { n: i + 1, name }),
  }));
  const labels = group.names.map((name, i) => {
    const on = { on: [`${root}.${group.group}.${i + 1}`], dark: 'black' };
    return { path: `${root}.${group.labels}.${i + 1}`, light: on, dark: on, desc: fill(group.labelDesc, { n: i + 1, name }) };
  });
  return [...fills, ...labels];
}

function sequentialEntries(group: z.infer<typeof sequentialSchema>, ctx: Context): Entry[] {
  return group.roles.flatMap((role) =>
    group.light.map((lightGrade, i) => ({
      path: `${roleToken(ctx, 'engines.dataviz')}.${group.group}.${familyOf(ctx.fam, role)}.${i + 1}`,
      light: `${role}.${lightGrade}`,
      dark: `${role}.${group.dark[i]}`,
      desc: fill(group.desc, { n: i + 1, family: familyOf(ctx.fam, role) }),
      descDark: fill(group.descDark, { n: i + 1, family: familyOf(ctx.fam, role) }),
    })),
  );
}

function divergingEntries(group: z.infer<typeof divergingSchema>, ctx: Context): Entry[] {
  const from = familyOf(ctx.fam, group.from);
  const to = familyOf(ctx.fam, group.to);
  return group.light.map((light, i) => ({
    path: `${roleToken(ctx, 'engines.dataviz')}.${group.group}.${from}-${to}.${i + 1}`,
    light,
    dark: group.dark[i] ?? '',
    desc: fill(group.desc, { n: i + 1, from, to }),
  }));
}

function bandEntries(ctx: Context): Entry[] {
  const { band } = ctx.cfg;
  const runs = `, which runs ${listWords(band.stops.map(({ name }) => name))}`;
  return band.stops.map(({ name }, i) => {
    const value = `{color.brand.${name}}`;
    return { path: `${roleToken(ctx, 'engines.band')}.${i + 1}`, light: value, dark: value, desc: `${stopLead(band, i, ctx.registry)}${runs}.` };
  });
}

function expandGroup(group: Group, ctx: Context): Entry[] {
  switch (group.group) {
    case 'categorical':
      return categoricalEntries(group, ctx);
    case 'sequential':
      return sequentialEntries(group, ctx);
    case 'diverging':
      return divergingEntries(group, ctx);
    case 'band':
      return bandEntries(ctx);
  }
}

const applies = (entry: Entry, ctx: Context): boolean =>
  !entry.when || Object.entries(entry.when).every(([key, value]) => optionOf(ctx.cfg, key) === value);

function expandTable(table: z.infer<typeof registrySchema>['tokens'], ctx: Context): Entry[] {
  return table.flatMap((raw) => {
    if ('group' in raw) {
      return expandGroup(raw, ctx);
    }
    return applies(raw, ctx) ? [raw] : [];
  });
}

function describe(entry: Entry, mode: Mode, ctx: Context): string {
  const text = mode === 'dark' && entry.descDark ? entry.descDark : entry.desc;
  const chosen = typeof text === 'string' ? text : text[optionOf(ctx.cfg, text.variant) ?? ''];
  if (chosen === undefined) {
    throw new Error(`The semantic role table has no description of ${entry.path} for the config`);
  }
  return fill(chosen, { inkLabel: ctx.label });
}

// The value of a token that was settled, by its path.
function settled(values: ReadonlyMap<string, Value>, path: string): Value {
  return known(values.get(path), `The semantic role table has no value for ${path}`);
}

// The text color on fills is chosen by contrast, once the values of the fills are known. A fill that the config leaves out (its `when`) is not counted.
function fillHexes(on: OnSpec, values: ReadonlyMap<string, Value>, ctx: Context): string[] {
  return on.on.flatMap((path) => {
    const found = values.get(path);
    return found === undefined ? [] : [hexOf(ctx, found)];
  });
}

// The candidates for the text color on fills: white, and the dark color that the value names, or the dark neutral when it names none.
function inksOf(on: OnSpec, mode: Mode, ctx: Context): readonly [light: Value, dark: Value] {
  return ['{color.white}', on.dark === undefined ? darkNeutral(ctx, mode) : resolveWord(on.dark, ctx)];
}

// The text color on fills: the more readable of the two inks, or the one that the brand's own main button points to (see ownInk).
function textOnFills(on: OnSpec, mode: Mode, { values, ctx }: { readonly values: ReadonlyMap<string, Value>; readonly ctx: Context }): Value {
  const [light, dark] = inksOf(on, mode, ctx);
  const fills = fillHexes(on, values, ctx);
  const own = ownInk(ctx.palettes[mode], [hexOf(ctx, light), hexOf(ctx, dark)], fills);
  return own === undefined ? pickOn(ctx, [light, dark], fills) : { light, dark }[own];
}

// Returns the nested token object of one mode.
function buildMode(mode: Mode, entries: readonly Entry[], ctx: Context): Record<string, Token | TokenTree> {
  const values = new Map<string, Value>();
  const texts: { readonly path: string; readonly on: OnSpec }[] = [];
  for (const e of entries) {
    const v = statedValue(e, mode, ctx) ?? resolveSpec(e[mode], ctx);
    if (isOn(v)) {
      texts.push({ path: e.path, on: v });
    } else {
      values.set(e.path, v);
    }
  }
  for (const { path, on } of texts) {
    values.set(path, textOnFills(on, mode, { values, ctx }));
  }
  const root: Record<string, Token | TokenTree> = {};
  for (const e of entries) {
    setPath(root, e.path, { $type: 'color', $value: settled(values, e.path), $description: describe(e, mode, ctx) });
  }
  return root;
}

// The smallest contrast of a shape that a person has to see, against what is beside it.
const MIN_SHAPE = 3;
/**
 * The smallest contrast a filled action has against the page, so that its shape shows. The dark theme asks for more, because a dark
 * brand color on the dark page is hard to see, and the theme has light grades to offer in its place.
 */
export const MIN_FILL = { light: 1.2, dark: 3 } as const;
const FIRST_STATE = { light: 'darker', dark: 'lighter' } as const;
const PRIMARY_GRADES = { light: [60, 70, 80], dark: [30, 20, 40] } as const;

/** A color and the color it takes under the pointer and while pressed. */
type States = readonly [rest: string, hover: string, pressed: string];

// The brand color of the primary family with its states, when text can be read on all three. Null when it cannot be used.
function brandStates(ctx: Context, first: 'darker' | 'lighter', fits: (hex: string) => boolean): States | null {
  const alias = brandAliasFor(ctx, 'p');
  if (!alias || !fits(ctx.hexOfAlias(alias))) {
    return null;
  }
  const aliasOf = new Map(GRADES.map((grade) => [ctx.hexOfAlias(ctx.ramp('p', grade)), ctx.ramp('p', grade)]));
  const states = statesOf(ctx.hexOfAlias(alias), [...aliasOf.keys()], { first, fits });
  if (!states) {
    return null;
  }
  const [hover, pressed] = states.map((hex) => aliasOf.get(hex) ?? alias);
  return hover === undefined || pressed === undefined ? null : [alias, hover, pressed];
}

// A solid primary action is filled with the brand color itself, so that a button has the color people know the brand by. Where the brand
// color carries no readable text or does not show on the page, grades of its ramp fill the action.
function decidePrimaryFill(ctx: Context, mode: Mode): States {
  const [rest, hover, pressed] = PRIMARY_GRADES[mode];
  const fallback: States = [ctx.ramp('p', rest), ctx.ramp('p', hover), ctx.ramp('p', pressed)];
  const alias = brandAliasFor(ctx, 'p');
  if (!alias) {
    return fallback;
  }
  const page = ctx.hexOfAlias(mode === 'light' ? '{color.white}' : ctx.ramp('n', 95));
  const ink = hexOf(ctx, pickOn(ctx, neutralInks(ctx, mode), [ctx.hexOfAlias(alias)]));
  const own = brandStates(ctx, FIRST_STATE[mode], (hex) => contrast(ink, hex) >= MIN_TEXT && contrast(page, hex) >= MIN_FILL[mode]);
  if (!own && mode === 'light') {
    ctx.notes.push(
      `color.brand.${ctx.fam.p} cannot fill a solid primary action: its text is not readable in every state, or the action does not show on the page. ${fallback[0]} fills it instead.`,
    );
  }
  return own ?? fallback;
}

// What stands on the light backgrounds has the brand color itself in the light theme, when it reaches the contrast asked for on every one of them:
// 4.5:1 for links and the text of secondary actions, 3:1 for a shape (the focus ring, a checked control), whose white mark is read like text.
function decideOnPage(ctx: Context, min: number): readonly [rest: string, hover: string] {
  const white = ctx.hexOfAlias('{color.white}');
  const surfaces = [white, ...[ctx.ramp('n', 5), ctx.ramp('n', 10), ctx.ramp('p', 5)].map((alias) => ctx.hexOfAlias(alias))];
  const own = brandStates(ctx, 'darker', (hex) => contrast(white, hex) >= MIN_TEXT && surfaces.every((surface) => contrast(surface, hex) >= min));
  return own ? [own[0], own[1]] : [ctx.ramp('p', 60), ctx.ramp('p', 70)];
}

// The values of the role table for everything a person acts on.
function decideActions(ctx: Context): Record<string, string> {
  const [light, lightHover, lightPressed] = decidePrimaryFill(ctx, 'light');
  const [dark, darkHover, darkPressed] = decidePrimaryFill(ctx, 'dark');
  const [text, textHover] = decideOnPage(ctx, MIN_TEXT);
  const [shape, shapeHover] = decideOnPage(ctx, MIN_SHAPE);
  return {
    $primaryFill: light,
    $primaryFillHover: lightHover,
    $primaryFillPressed: lightPressed,
    $primaryFillDark: dark,
    $primaryFillDarkHover: darkHover,
    $primaryFillDarkPressed: darkPressed,
    $actionText: text,
    $actionTextHover: textHover,
    $actionShape: shape,
    $actionShapeHover: shapeHover,
  };
}

// A brand that states an accent color has a second filled button, in that color. The brand color of the
// accent family fills it in the light theme when one text color reaches 4.5:1 on it and on its hover and pressed
// grades. Otherwise grade 60 fills it, which carries white text.
function decideAccentFill(ctx: Context, table: ReadonlyMap<string, Entry>): string {
  const fallback = ctx.ramp('a', 60);
  const alias = ctx.cfg.roles.accentAction === 'solid' ? brandAliasFor(ctx, 'a') : null;
  if (!alias) {
    return fallback;
  }
  const state = (name: string) => stateHex(ctx, entryAt(table, `${roleToken(ctx, 'engines.accent-actions')}.${name}`), 'light');
  const worst = bestScore(ctx, 'light', [ctx.hexOfAlias(alias), state('background-hover'), state('background-pressed')]);
  return worst >= MIN_TEXT ? alias : fallback;
}

const isEntry = (token: z.infer<typeof registrySchema>['tokens'][number]): token is Entry => 'path' in token;

export function buildSemanticColor(cfg: NormalizedConfig, palette: Palette, from: Sources) {
  const registry = parsed(registrySchema, from.stock.json('semantic-roles.json'), stockFileName('semantic-roles.json'));
  const ctx = makeContext(cfg, palette, from);
  const byPath = new Map(registry.tokens.filter(isEntry).map((t): [string, Entry] => [t.path, t]));
  ctx.decided['$brandText'] = decideBrandText(ctx);
  const brandFill = decideBrandFill(ctx);
  ctx.decided['$brandFill'] = brandFill;
  ctx.decided['$brandTint'] = decideBrandTint(ctx, brandFill, 'light');
  ctx.decided['$brandTintDark'] = decideBrandTint(ctx, brandFill, 'dark');
  ctx.decided['$warningBrand'] = decideWarning(ctx, byPath);
  Object.assign(ctx.decided, decideActions(ctx));
  ctx.decided['$accentFill'] = decideAccentFill(ctx, byPath);
  const entries = expandTable(registry.tokens, ctx);
  const light = buildMode('light', entries, ctx);
  const dark = buildMode('dark', entries, ctx);
  return { light: { color: light['color'] }, dark: { color: dark['color'] }, notes: ctx.notes };
}
