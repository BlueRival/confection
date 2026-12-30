// The role table of the semantic colors (builder/stock/semantic-roles.json) as the build reads it, and what the choosers of the colors work with.
import { z } from 'zod';
import type { Registry } from './registry.ts';
import { stockFileName } from '../../pipeline/stock-file-name.ts';
import { completePalette } from './complete-palette.ts';
import { statedPaletteSchema } from './stated-colors.ts';
import { normalizedConfigSchema } from './config.ts';
import type { NormalizedConfig } from './config.ts';
import { functionOf, parsed } from '../../pipeline/schemas.ts';
import { tokenOf, tokenRolesSchema } from '../../pipeline/token-roles.ts';
import type { TokenRoleName } from '../../pipeline/token-roles.ts';
import { colorValueSchema } from '../../boundaries/token-tree.ts';

export const MODES = ['light', 'dark'] as const;
export type Mode = (typeof MODES)[number];
export const MIN_TEXT = 4.5;

/** What the semantic color files read of the palette: the shadow color, and the hex that an alias leads to. */
const paletteSchema = z.object({ shadowHex: z.string(), hexOfAlias: functionOf<(alias: string) => string>() }).readonly();
export type Palette = z.infer<typeof paletteSchema>;

/** What the semantic color files read besides the config and the palette: the stock of the template, and its token roles. */
const sourcesSchema = z.object({ stock: z.custom<Registry>(), roles: tokenRolesSchema }).readonly();
export type Sources = z.infer<typeof sourcesSchema>;

/** The value of a token: an alias in braces, or a color. */
const valueSchema = z.union([z.string(), colorValueSchema]);
export type Value = z.infer<typeof valueSchema>;

/**
 * A value that is the text color on the fills at these token paths, which is chosen by contrast once the fills are known: white or a dark color. The dark color is
 * the dark neutral, or the word that `dark` gives.
 */
const onSchema = z.object({ on: z.array(z.string()).readonly(), dark: z.string().optional() }).readonly();
export type OnSpec = z.infer<typeof onSchema>;

/** A value of the role table: a word, the text color on fills, or the words by the option of the roles that a variant names. */
const wordSchema = z.union([z.string(), onSchema]);
const variantSchema = z.object({ variant: z.string() }).catchall(wordSchema).readonly();
const specSchema = z.union([wordSchema, variantSchema]);
export type Spec = z.infer<typeof specSchema>;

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
export type Entry = z.infer<typeof entrySchema>;

export const categoricalSchema = z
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
export const sequentialSchema = z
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
export const divergingSchema = z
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
/** Asks for the sets of chart colors, which are made from the chart colors of the table (chart-palette-values.ts). */
const palettesGroupSchema = z.object({ group: z.literal('palettes') }).readonly();
const groupSchema = z.discriminatedUnion('group', [categoricalSchema, sequentialSchema, divergingSchema, bandGroupSchema, palettesGroupSchema]);
export type Group = z.infer<typeof groupSchema>;

/** The role table (builder/stock/semantic-roles.json): the tokens and the groups of tokens. */
export const registrySchema = z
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
export type Context = z.infer<typeof contextSchema>;

// The alphas are read from the opacity tokens, so a color and the token it depends on are one fact: the backdrop behind
// modal content, and the strongest tint that any state of an item has.
const OPACITY_FILE = 'tokens/primitive/opacity.tokens.json';
const alphasOf = (registry: Registry) => {
  const { scrim, state } = parsed(opacitySchema, registry.json(OPACITY_FILE), stockFileName(OPACITY_FILE)).opacity;
  const alphas = { hover: state.hover.$value, pressed: state.pressed.$value };
  return { alphas, scrimAlpha: scrim.$value, stateAlpha: Math.max(...Object.values(state).map((alpha) => alpha.$value)) };
};

// Fills the placeholders of a description. A placeholder with no value stays as written, which a test catches.
export function fill(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (m: string, key: string) => (key in values ? String(values[key]) : m));
}

// The option that a reference such as roles.primaryAction names, as the config has it.
export function optionOf(cfg: NormalizedConfig, reference: string): string | undefined {
  return new Map(Object.entries(cfg.roles)).get(reference.split('.')[1] ?? '');
}

export function familyOf(fam: Context['fam'], role: string): string {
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
export const roleToken = (ctx: Context, name: TokenRoleName): string => tokenOf(ctx.roles, name);

export function makeContext(cfg: NormalizedConfig, palette: Palette, from: Sources): Context {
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
