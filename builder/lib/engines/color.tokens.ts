// Writes the semantic color files for light and dark from the role table in builder/stock/semantic-roles.json.
// The table names a role and a grade for every token. This module picks the brand-dependent variants and chooses
// the text color on every fill by contrast, so a fill never gets white text by assumption.
import { known } from '../../pipeline/known.ts';
import { z } from 'zod';
import { stockFileName } from '../../pipeline/stock-file-name.ts';
import { ownInk } from './own-ink.ts';
import { addPalettes, decideSerious } from './chart-palette-values.ts';
import { stopLead } from './descriptions.ts';
import type { NormalizedConfig } from './config.ts';
import { setPath } from './tokens.ts';
import { parsed } from '../../pipeline/schemas.ts';
import type { Token, TokenTree } from '../../boundaries/token-tree.ts';
import {
  fill,
  optionOf,
  familyOf,
  roleToken,
  makeContext,
  categoricalSchema,
  sequentialSchema,
  divergingSchema,
  registrySchema,
} from './color.table.ts';
import type { Mode, Palette, Sources, Value, OnSpec, Entry, Group, Context } from './color.table.ts';
import { darkNeutral, statedValue, pickOn, resolveWord, isOn, resolveSpec, hexOf } from './color.words.ts';
import { decideBrandText, decideBrandFill, decideBrandTint, decideWarning, decideActions, decideAccentFill } from './color.decisions.ts';

function listWords(words: readonly string[]): string {
  if (words.length <= 2) {
    return words.join(' and ');
  }
  return `${words.slice(0, -1).join(', ')}, and ${words.at(-1)}`;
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
    case 'palettes':
      return [];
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

// The tokens of the table, and whether it asks for the sets of chart colors.
type Table = { readonly entries: readonly Entry[]; readonly hasPalettes: boolean };

// Returns the nested token object of one mode.
function buildMode(mode: Mode, { entries, hasPalettes }: Table, ctx: Context): Record<string, Token | TokenTree> {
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
  const palettes = hasPalettes ? addPalettes(values, mode, ctx) : [];
  const root: Record<string, Token | TokenTree> = {};
  for (const e of entries) {
    setPath(root, e.path, { $type: 'color', $value: settled(values, e.path), $description: describe(e, mode, ctx) });
  }
  for (const { path, desc } of palettes) {
    setPath(root, path, { $type: 'color', $value: settled(values, path), $description: desc });
  }
  return root;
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
  const hasPalettes = registry.tokens.some((token) => 'group' in token && token.group === 'palettes');
  Object.assign(ctx.decided, decideActions(ctx), hasPalettes ? decideSerious(ctx, byPath) : {});
  ctx.decided['$accentFill'] = decideAccentFill(ctx, byPath);
  const table = { entries: expandTable(registry.tokens, ctx), hasPalettes };
  const light = buildMode('light', table, ctx);
  const dark = buildMode('dark', table, ctx);
  return { light: { color: light['color'] }, dark: { color: dark['color'] }, notes: ctx.notes };
}
