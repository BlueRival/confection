// The values of the role table that depend on the brand: its background and tint, and the fills of main, accent and warning actions.
import { blend, contrast } from './color.ts';
import { statesOf } from './color-states.ts';
import { GRADES } from './ramps.ts';
import { MODES, MIN_TEXT, familyOf, roleToken } from './color.table.ts';
import type { Mode, Entry, Context } from './color.table.ts';
import { pickOn, neutralInks, bestScore, hexOf, entryAt, stateHex } from './color.words.ts';

// The brand color of a family, when the brand has one.
function brandAliasFor(ctx: Context, role: string): string | null {
  const name = familyOf(ctx.fam, role);
  return ctx.cfg.brand.some((b) => b.name === name) ? `{color.brand.${name}}` : null;
}

// Text on the brand color of the primary family, used as the text and border color of the brand.
export function decideBrandText(ctx: Context): string {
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

export function decideBrandFill(ctx: Context): string {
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
export function decideBrandTint(ctx: Context, brandFill: string, mode: Mode): string {
  const fillHex = ctx.palettes[mode].brand ?? ctx.hexOfAlias(ctx.cfg.roles.dark === 'ink' ? ctx.inkAlias : brandFill);
  const texts = MODES.map((one) => hexOf(ctx, pickOn(ctx, neutralInks(ctx, one), [fillHex])));
  const white = ctx.hexOfAlias('{color.white}');
  const [own, opposite] = texts.includes(white) ? ['white', 'black'] : ['black', 'white'];
  const tinted = blend(ctx.hexOfAlias(`{color.${own}}`), ctx.stateAlpha, fillHex);
  return `{color.${Math.min(...texts.map((text) => contrast(text, tinted))) >= MIN_TEXT ? own : opposite}}`;
}

// The brand color of the warning family fills warning actions and solid badges. Its hover and pressed states are
// ramp grades, so the text color must reach 4.5:1 on all three.
export function decideWarning(ctx: Context, table: ReadonlyMap<string, Entry>): string {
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
export function decideActions(ctx: Context): Record<string, string> {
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
export function decideAccentFill(ctx: Context, table: ReadonlyMap<string, Entry>): string {
  const fallback = ctx.ramp('a', 60);
  const alias = ctx.cfg.roles.accentAction === 'solid' ? brandAliasFor(ctx, 'a') : null;
  if (!alias) {
    return fallback;
  }
  const state = (name: string) => stateHex(ctx, entryAt(table, `${roleToken(ctx, 'engines.accent-actions')}.${name}`), 'light');
  const worst = bestScore(ctx, 'light', [ctx.hexOfAlias(alias), state('background-hover'), state('background-pressed')]);
  return worst >= MIN_TEXT ? alias : fallback;
}
