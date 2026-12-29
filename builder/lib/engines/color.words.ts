// The values of the role table: what a word of the table stands for, and the text color that can be read on a fill.
import { contrast, dtcgColor } from './color.ts';
import { statedColor } from './stated-colors.ts';
import { isAlias } from './tokens.ts';
import { optionOf, roleToken } from './color.table.ts';
import type { Mode, Value, OnSpec, Spec, Entry, Context } from './color.table.ts';

const DARK_NEUTRAL_GRADE = { light: 90, dark: 95 };

export function darkNeutral(ctx: Context, mode: Mode): string {
  return ctx.ramp('n', DARK_NEUTRAL_GRADE[mode]);
}

// The exact color that the brand states for a token, when it states one.
export function statedValue(entry: Entry, mode: Mode, ctx: Context): Value | undefined {
  if (entry.stated === undefined) {
    return undefined;
  }
  const inks = [ctx.hexOfAlias('{color.white}'), ctx.hexOfAlias(darkNeutral(ctx, mode))] as const;
  const hex = statedColor(entry.stated, { palette: ctx.palettes[mode], inks, alphas: ctx.alphas });
  return hex === undefined ? undefined : dtcgColor(hex);
}

// The better of the candidates: the one with the higher lowest contrast across the fills the text sits on.
export function pickOn(ctx: Context, candidates: readonly Value[], hexesOfFills: readonly string[]): Value {
  const score = (candidate: Value) => Math.min(...hexesOfFills.map((h) => contrast(hexOf(ctx, candidate), h)));
  return candidates.reduce((best, c) => (score(c) > score(best) ? c : best));
}

// The candidates for text on a fill: white and the dark neutral.
export const neutralInks = (ctx: Context, mode: Mode): Value[] => ['{color.white}', darkNeutral(ctx, mode)];

export const bestScore = (ctx: Context, mode: Mode, hexesOfFills: readonly string[]): number => {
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

export function resolveWord(word: string, ctx: Context): Value {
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

export const isOn = (spec: Value | OnSpec): spec is OnSpec => typeof spec !== 'string' && 'on' in spec;

// The value of a table entry for the config: a variant takes the words of the option that the config has.
export function resolveSpec(spec: Spec, ctx: Context): Value | OnSpec {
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

export const hexOf = (ctx: Context, value: Value): string => (typeof value === 'string' ? ctx.hexOfAlias(value) : value.hex);

// The entry of the table at a token path.
export function entryAt(table: ReadonlyMap<string, Entry>, path: string): Entry {
  const entry = table.get(path);
  if (entry === undefined) {
    throw new Error(`The semantic role table has no token ${path}`);
  }
  return entry;
}

// The hex of a state of an action, as the table gives it for a theme. A text color that is chosen by contrast has no hex of its own.
export function stateHex(ctx: Context, entry: Entry, mode: Mode): string {
  const value = resolveSpec(entry[mode], ctx);
  if (isOn(value)) {
    throw new Error(`The semantic role table gives ${entry.path} no color of its own`);
  }
  return hexOf(ctx, value);
}
