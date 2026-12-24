// The colors of the code on a page, chosen from the palette of the brand: for each kind of code a reference to a step of a color family, never a color made
// up outside the palette. Pure: the same palette and surface always give the same references.
// The rules, in order: every color reaches 4.5 to 1 against the surface the code stands on (the punctuation 7 to 1); the comment is the quietest, a step of the
// neutral family; the other kinds take their hue from the colored families, handed out so that kinds that stand next to each other in code are far apart in
// hue; within a family a kind takes the step with the most chroma that is readable; a family that serves two kinds gives them steps 0.1 apart in lightness,
// or one color when it has no such steps. The numbers and the kinds of these rules, the design system says (boundaries/code-color-choices.ts).
import { converter } from 'culori';
import { z } from 'zod';
import { SYNTAX_KINDS, syntaxKindSchema } from '../boundaries/code-color-choices.ts';
import type { CodeColorChoices, HueKind, SyntaxKind } from '../boundaries/code-color-choices.ts';
import { BuilderError } from '../pipeline/builder-error.ts';
import { contrast } from './color.ts';

const syntaxStepSchema = z.object({ step: z.string(), hex: z.string() }).readonly();
const syntaxFamilySchema = z.object({ name: z.string(), steps: z.array(syntaxStepSchema).readonly() }).readonly();
export type SyntaxFamily = z.infer<typeof syntaxFamilySchema>;

/** The palette as the build has it: every family with its steps (in the order of the palette), the name of the neutral family, and the name of the primary one. */
export const syntaxPaletteSchema = z
  .object({ families: z.array(syntaxFamilySchema).readonly(), neutral: z.string(), primary: z.string() })
  .readonly();
export type SyntaxPalette = z.infer<typeof syntaxPaletteSchema>;

const RAMP_STEP = /^color\.([a-z][a-z0-9-]*)\.(\d+)$/;

/** The color families of the tokens (a token `color.<family>.<step>`), with their steps, in the order of the tokens. The brand colors and the chart colors are not steps of a ramp. */
export function syntaxPaletteOf(
  tokens: Readonly<Record<string, string>>,
  roles: { readonly primary: string; readonly neutral: string },
): SyntaxPalette {
  const families = new Map<string, SyntaxFamily['steps'][number][]>();
  for (const [path, hex] of Object.entries(tokens)) {
    const [, family, step] = RAMP_STEP.exec(path) ?? [];
    if (family === undefined || step === undefined) {
      continue;
    }
    families.set(family, [...(families.get(family) ?? []), { step, hex }]);
  }
  return { families: [...families].map(([name, steps]) => ({ name, steps })), neutral: roles.neutral, primary: roles.primary };
}

/** A token of the palette: its family and its step. */
export const syntaxTokenSchema = z.object({ family: z.string(), step: z.string() }).readonly();
export type SyntaxToken = z.infer<typeof syntaxTokenSchema>;

/** The token of each kind of code. */
export const syntaxColorsSchema = z.record(syntaxKindSchema, syntaxTokenSchema).readonly();
export type SyntaxColors = z.infer<typeof syntaxColorsSchema>;

const toOklch = converter('oklch');

// A step with what the choice needs of it: its contrast against the surface, and its lightness, chroma, and hue in OKLCH.
const candidateSchema = z
  .object({ family: z.string(), step: z.string(), hex: z.string(), ratio: z.number(), lightness: z.number(), chroma: z.number(), hue: z.number() })
  .readonly();
type Candidate = z.infer<typeof candidateSchema>;
// A color family that has a readable step: its name, its hue (the hue of its liveliest readable step), and its readable steps.
const readableFamilySchema = z.object({ name: z.string(), hue: z.number(), readable: z.array(candidateSchema).readonly() }).readonly();
type Family = z.infer<typeof readableFamilySchema>;

const candidateOf =
  (family: string, surface: string) =>
  (one: { readonly step: string; readonly hex: string }): Candidate => {
    const { l, c, h } = toOklch(one.hex) ?? { l: 0, c: 0, h: 0 };
    return { family, step: one.step, hex: one.hex, ratio: contrast(one.hex, surface), lightness: l, chroma: c, hue: h ?? 0 };
  };

const tokenOf = ({ family, step }: Candidate): SyntaxToken => ({ family, step });

// The steps of a family with the most chroma first. The sort is stable, so equal chroma keeps the order of the palette.
const livelyFirst = (steps: readonly Candidate[]): Candidate[] => [...steps].toSorted((a, b) => b.chroma - a.chroma);

const hueDistance = (a: number, b: number): number => {
  const apart = Math.abs(a - b) % 360;
  return Math.min(apart, 360 - apart);
};

// A family is used by its hue: the hue of its liveliest readable step. A step is readable from the contrast `least` against the surface.
function readableFamily(family: z.infer<typeof syntaxFamilySchema>, surface: string, least: number): Family | undefined {
  const readable = family.steps.map(candidateOf(family.name, surface)).filter((one) => one.ratio >= least);
  const [lively] = livelyFirst(readable);
  return lively === undefined ? undefined : { name: family.name, hue: lively.hue, readable };
}

// Every way to give each of `slots` kinds one family of `pool`, in the order of the pool. A family serves two kinds only when `reuse` is true.
function assignments(pool: readonly Family[], slots: number, reuse: boolean): Family[][] {
  let partial: Family[][] = [[]];
  for (let slot = 0; slot < slots; slot += 1) {
    partial = partial.flatMap((chosen) => pool.filter((family) => reuse || !chosen.includes(family)).map((family) => [...chosen, family]));
  }
  return partial;
}

// The family that a kind takes in a hand-out: the primary for a kind of the primary, else the family at the place of the kind among the other kinds.
const familyOfKind =
  (primary: Family, others: readonly Family[], choices: CodeColorChoices) =>
  (kind: HueKind): Family =>
    choices.primary.includes(kind) ? primary : (others[choices.others.indexOf(kind)] ?? primary);

/** How far apart the neighbors are in a hand-out of families: the nearest pair first, then the sum over all pairs. */
function spreadOf(primary: Family, others: readonly Family[], choices: CodeColorChoices): readonly [number, number] {
  const familyOf = familyOfKind(primary, others, choices);
  const distances = choices.neighbors.map(([a, b]) => hueDistance(familyOf(a).hue, familyOf(b).hue));
  return [Math.min(...distances), distances.reduce((sum, one) => sum + one, 0)];
}

const better = (a: readonly [number, number], b: readonly [number, number]): boolean => a[0] > b[0] || (a[0] === b[0] && a[1] > b[1]);

// The families that the kinds besides the ones of the primary take. With as many other families as such kinds, each kind has a family of its own; with fewer the
// primary joins the pool and a family serves more than one kind. The pool is in the order of hue, so a tie goes to the first hand-out in that order.
function chooseFamilies(primary: Family, others: readonly Family[], choices: CodeColorChoices): Family[] {
  const injective = others.length >= choices.others.length;
  const byHue = [...(injective ? others : [primary, ...others])].toSorted((a, b) => a.hue - b.hue);
  const found = assignments(byHue, choices.others.length, !injective).reduce<
    { readonly handOut: Family[]; readonly spread: readonly [number, number] } | undefined
  >((best, handOut) => {
    const spread = spreadOf(primary, handOut, choices);
    return best === undefined || better(spread, best.spread) ? { handOut, spread } : best;
  }, undefined);
  return found?.handOut ?? [];
}

// Every colored kind of code is written out, so the compiler refuses a table that lacks one.
const eachHue = (of: (kind: HueKind) => SyntaxToken): Record<HueKind, SyntaxToken> => ({
  keyword: of('keyword'),
  string: of('string'),
  number: of('number'),
  tag: of('tag'),
  attribute: of('attribute'),
  property: of('property'),
  function: of('function'),
});

/**
 * The token of each kind of code on `surface`. The neutral family gives the comment (the step with the least contrast that is readable) and the punctuation (a
 * step between the comment and the strongest step, which is the one of plain text, that has the contrast of the punctuation); the other families give the seven kinds that have a hue. A palette with no readable
 * colored family gives those kinds the most readable neutral step. It fails when the palette has no neutral family.
 */
export function syntaxColors(palette: SyntaxPalette, surface: string, choices: CodeColorChoices): SyntaxColors {
  const neutralFamily = palette.families.find((family) => family.name === palette.neutral);
  if (neutralFamily === undefined) {
    throw new BuilderError(`The palette has no neutral family named ${palette.neutral}.`);
  }
  const neutral = neutralFamily.steps.map(candidateOf(neutralFamily.name, surface));
  const byRatio = [...neutral].toSorted((a, b) => a.ratio - b.ratio);
  const strongest = byRatio.at(-1);
  if (strongest === undefined) {
    throw new BuilderError(`The neutral family ${palette.neutral} has no steps.`);
  }
  const comment = byRatio.find((one) => one.ratio >= choices.readable) ?? strongest;
  const punctuation =
    byRatio.find((one) => one.ratio >= choices.punctuationReadable && one.ratio > comment.ratio && one.ratio < strongest.ratio) ??
    byRatio.find((one) => one.ratio >= choices.punctuationReadable) ??
    strongest;

  const colored = palette.families
    .filter((family) => family.name !== palette.neutral)
    .flatMap((family) => readableFamily(family, surface, choices.readable) ?? []);
  const primary = colored.find((family) => family.name === palette.primary) ?? colored[0];
  const hues: Record<HueKind, SyntaxToken> = (() => {
    if (primary === undefined) {
      return eachHue(() => tokenOf(strongest));
    }
    const handOut = chooseFamilies(
      primary,
      colored.filter((family) => family !== primary),
      choices,
    );
    const familyOf = familyOfKind(primary, handOut, choices);
    // Each kind in turn takes the liveliest step of its family that is the gap apart in lightness from the steps the family already gave; with none, the liveliest step.
    const given = new Map<string, Candidate[]>();
    const chosen = new Map(
      choices.order.map((kind): [HueKind, SyntaxToken] => {
        const family = familyOf(kind);
        const lively = livelyFirst(family.readable);
        const used = given.get(family.name) ?? [];
        const step =
          lively.find((one) => used.every((other) => Math.abs(one.lightness - other.lightness) >= choices.lightnessGap)) ?? lively[0] ?? strongest;
        given.set(family.name, [...used, step]);
        return [kind, tokenOf(step)];
      }),
    );
    return eachHue((kind) => chosen.get(kind) ?? tokenOf(strongest));
  })();

  const all: Record<SyntaxKind, SyntaxToken> = { comment: tokenOf(comment), punctuation: tokenOf(punctuation), ...hues };
  return syntaxColorsSchema.parse(Object.fromEntries(SYNTAX_KINDS.map((kind) => [kind, all[kind]])));
}
