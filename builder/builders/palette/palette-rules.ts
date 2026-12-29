// What the palette is, decided without a file: which names are offered, the colors each name resolves to in each theme, and the text of
// palette.css and palette.json. The edge that reads the tokens and writes the files is build-palette.ts.
//
// A palette name is "<hue>-<step>". Each name sets 4 custom properties: --<prefix>-palette-background, -foreground, -border, and -icon. In
// dark mode a name resolves to the mirrored step (5 and 95, 10 and 90, and so on). The family of a meaning (info, success, warning, or error, whose
// colors are also the severities) keeps some of its steps for the meaning: no name has them. Which steps a name may have, which steps a meaning keeps,
// and which colors an ink may be, the design system says (boundaries/palette-choices.ts), so every brand has the same names.
import { z } from 'zod';
import { filled } from '../../boundaries/filled.ts';
import { paletteChoicesSchema } from '../../boundaries/palette-choices.ts';
import { BuilderError } from '../../pipeline/builder-error.ts';
import { functionOf } from '../../pipeline/schemas.ts';
import type { Mode } from '../../services/token-values.ts';
import { darkRules } from '../theme-rules.ts';
import type { DefaultTheme } from '../theme-rules.ts';
import { contrast, luminance } from '../../services/color.ts';

// The luminance at which black and white have the same contrast on a color. A color above it is light, and its border is one step darker.
const LIGHT_LUMINANCE = 0.179;
const MODES = ['light', 'dark'] as const;
const modeSchema = z.enum(MODES);

/** The hex of the color that the token at a path has in one theme, with its aliases followed. */
export type HexOf = (mode: Mode, path: string) => string;

/** What the palette reads of the system: its colors, the family that the ink comes from, and what the design system decides about the palette. */
const paletteContextSchema = z
  .object({
    hexOf: functionOf<HexOf>(),
    neutral: z.string(),
    /** The family of each role, such as yellow for warning. */
    roles: z.record(z.string(), z.string()).readonly(),
    choices: paletteChoicesSchema,
  })
  .readonly();
export type PaletteContext = z.infer<typeof paletteContextSchema>;

/** The colors that one name resolves to in one theme. */
const resolvedSchema = z
  .object({
    /** The step the name has in this theme: the step itself in light, its mirror in dark. */
    used: z.number(),
    background: z.string(),
    border: z.string(),
    foreground: z.string(),
    icon: z.string(),
    /** The contrast of the text color on the background, and of the icon color. */
    textRatio: z.number(),
    iconRatio: z.number(),
  })
  .readonly();
export type Resolved = z.infer<typeof resolvedSchema>;

const excludedSchema = z.object({ name: z.string(), light: z.string(), dark: z.string() }).readonly();
export type Excluded = z.infer<typeof excludedSchema>;

const ruleSchema = z.object({ name: z.string(), colors: resolvedSchema }).readonly();
export type Rule = z.infer<typeof ruleSchema>;

const paletteSchema = z
  .object({
    offered: z.array(z.string()).readonly(),
    excluded: z.array(excludedSchema).readonly(),
    /** The offered names that have the color of a meaning of their own family, each with the theme: none when the kept steps are the right ones. */
    clashes: z.array(z.string()).readonly(),
    rules: z.record(modeSchema, z.array(ruleSchema).readonly()).readonly(),
  })
  .readonly();
export type Palette = z.infer<typeof paletteSchema>;

/** The step that takes the place of a step in the dark theme: as far from the other end. */
export const mirror = (step: number): number => 100 - step;

// The step `delta` places from `step` in the list of steps, held at the ends of the list.
const stepBy = (steps: readonly number[], step: number, delta: number): number =>
  steps[Math.min(steps.length - 1, Math.max(0, steps.indexOf(step) + delta))] ?? step;

// The most that red, green or blue of two colors may differ, of 255, for the two to be one color to a person. The ramp of a family passes near the
// color of the family, and the two are rounded on their own, so the codes say nothing.
const SAME_COLOR = 2;
const channelsOf = (hex: string): readonly number[] => [1, 3, 5].map((at) => Number.parseInt(hex.slice(at, at + 2), 16));

/** Whether two colors are one color to a person. */
export function sameColor(one: string, other: string): boolean {
  const theirs = channelsOf(other);
  return channelsOf(one).every((value, index) => Math.abs(value - (theirs[index] ?? 0)) <= SAME_COLOR);
}

/**
 * The ink for a text or an icon on a background: of the candidates of the design system (a dark ink and the darkest ink of the neutral ramp, white,
 * and the lightest ink of the neutral ramp) the one that has the most contrast, the first of them when two have the same. It fails when even that
 * one is under the ratio `min`.
 */
export function pickInk(
  background: string,
  min: number,
  mode: Mode,
  { hexOf, neutral, choices }: PaletteContext,
): { readonly c: string; readonly r: number } {
  const candidates = choices.ink.map((token) => hexOf(mode, filled(token, { neutral })));
  const scored = candidates.map((c) => ({ c, r: contrast(c, background) }));
  const best = scored.reduce((a, b) => (b.r > a.r ? b : a));
  if (best.r < min) {
    throw new BuilderError(`No ink reaches ${min}:1 on ${background}`);
  }
  return best;
}

/** The colors that the name `<hue>-<step>` resolves to in one theme. */
export function resolve(hue: string, step: number, mode: Mode, context: PaletteContext): Resolved {
  const used = mode === 'dark' ? mirror(step) : step;
  const background = context.hexOf(mode, `color.${hue}.${used}`);
  const light = luminance(background) > LIGHT_LUMINANCE;
  const border = context.hexOf(mode, `color.${hue}.${stepBy(context.choices.steps, used, light ? 1 : -1)}`);
  const foreground = pickInk(background, context.choices.textContrast, mode, context);
  const icon = pickInk(background, context.choices.iconContrast, mode, context);
  return { used, background, border, foreground: foreground.c, icon: icon.c, textRatio: foreground.r, iconRatio: icon.r };
}

// What the meanings keep of one family: the steps that no name has, and the colors of the meanings.
function keptOf(hue: string, { roles, choices }: PaletteContext): { readonly steps: readonly number[]; readonly colors: readonly string[] } {
  const kept = Object.entries(choices.reserved).flatMap(([role, entry]) => (roles[role] === hue ? [entry] : []));
  return { steps: kept.flatMap((entry) => entry.steps), colors: kept.flatMap((entry) => entry.colors) };
}

/**
 * Chooses the names of the palette: every step of every hue, in the order of the hues and then of the steps, except the steps that the meanings
 * keep of their family. The names do not depend on the colors, so every brand has the same ones. An offered name that has the color of a meaning of
 * its own family, to the eye, is named in `clashes`.
 */
export function choosePalette(hues: readonly string[], context: PaletteContext): Palette {
  const offered: string[] = [];
  const excluded: Excluded[] = [];
  const clashes: string[] = [];
  const rules: Record<Mode, Rule[]> = { light: [], dark: [] };
  for (const { hue, step, kept } of hues.flatMap((name) =>
    context.choices.steps.map((at) => ({ hue: name, step: at, kept: keptOf(name, context) })),
  )) {
    const name = `${hue}-${step}`;
    const colors = { light: resolve(hue, step, 'light', context), dark: resolve(hue, step, 'dark', context) };
    if (kept.steps.includes(step)) {
      excluded.push({ name, light: colors.light.background, dark: colors.dark.background });
      continue;
    }
    offered.push(name);
    for (const mode of MODES) {
      rules[mode].push({ name, colors: colors[mode] });
      if (kept.colors.some((token) => sameColor(context.hexOf(mode, token), colors[mode].background))) {
        clashes.push(`${name} ${mode}`);
      }
    }
  }
  return { offered, excluded, clashes, rules };
}

/** What the stylesheet of the palette depends on besides the colors: the prefix, the comment at its top, and the theme of a page that names none. */
interface PaletteSheet {
  readonly prefix: string;
  readonly header: string;
  readonly theme: DefaultTheme;
}

/**
 * The text of css/palette.css: a rule for each name that sets its four properties on the element that has `data-color="<name>"`, and the same
 * values as one set of custom properties for each name and theme. A shadow root cannot see the theme selectors of the rules, but custom
 * properties inherit into it, so the components read the second form.
 */
export function paletteCss({ rules }: Palette, { prefix, header, theme }: PaletteSheet): string {
  const body = (mode: Mode, before: string, indent: string): string =>
    rules[mode]
      .map(
        ({ name, colors }) =>
          `${indent}${before}[data-color="${name}"] {\n${indent}  --${prefix}-palette-background: ${colors.background};\n${indent}  --${prefix}-palette-foreground: ${colors.foreground};\n${indent}  --${prefix}-palette-border: ${colors.border};\n${indent}  --${prefix}-palette-icon: ${colors.icon};\n${indent}}`,
      )
      .join('\n');
  const vars = (mode: Mode, selector: string, indent: string): string =>
    `${indent}${selector} {\n${rules[mode]
      .map(({ name, colors }) =>
        (['background', 'foreground', 'border', 'icon'] as const)
          .map((part) => `${indent}  --${prefix}-palette-${name}-${part}: ${colors[part]};`)
          .join('\n'),
      )
      .join('\n')}\n${indent}}`;
  return [
    `/* ${header} */`,
    body('light', '', ''),
    vars('light', ':root', ''),
    '',
    darkRules(theme, (selector) => [body('dark', `${selector} `, '  '), vars('dark', selector, '  ')].join('\n')),
  ].join('\n');
}
