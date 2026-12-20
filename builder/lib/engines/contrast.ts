// The contrast pairs of the design system, checked on the generated token files.
import { loadMode, resolveColor } from './tokens.ts';
import { contrast, luminance } from './color.ts';
import { GRADES, TARGET_Y, TOLERANCE } from './ramps.ts';
import { isToken, parseTokenTree } from '../../boundaries/token-tree.ts';
import type { Token, TokenTree } from '../../boundaries/token-tree.ts';
import { CONTRAST_PAIRS_ROLE } from '../../pipeline/token-roles.ts';
import type { ContrastPair, TokenRoles } from '../../pipeline/token-roles.ts';

/** A contrast guarantee that does not hold. A pair of tokens carries its mode, its two tokens, and the least ratio; a ramp guarantee carries its rule, its family, and what is wrong. */
export type ContrastFailure =
  | { readonly ramp: true; readonly rule: string; readonly family: string; readonly detail: string }
  | {
      readonly ramp?: undefined;
      readonly mode: 'light' | 'dark';
      readonly fg: string;
      readonly bg: string;
      readonly min: number;
      readonly optional: boolean;
      readonly fgHex: string | null;
      readonly bgHex: string | null;
      readonly ratio: number;
      readonly missing?: true;
    };

type RampFailure = Extract<ContrastFailure, { readonly ramp: true }>;

const MODES = ['light', 'dark'] as const;

type Pair = { readonly mode: 'light' | 'dark'; readonly fg: string; readonly bg: string; readonly min: number; readonly optional: boolean };

// The pairs of the design system, in both modes: the tokens that the template names for the contrast pairs (the role `engines.contrast-pairs`).
function pairsOf(roles: TokenRoles): Pair[] {
  const pairs = roles.lists[CONTRAST_PAIRS_ROLE];
  return MODES.flatMap((mode) => pairs.map(({ fg, bg, min, optional }: ContrastPair) => ({ mode, fg, bg, min, optional: optional ?? false })));
}

// The guarantees of the color ramps, from the primitive ramp file: every grade within the luminance tolerance, and
// the contrast between grades that are far enough apart.
function rampFailures(files: ReadonlyMap<string, string>): RampFailure[] {
  const path = [...files.keys()].find((p) => p.endsWith('primitive/color-ramps.tokens.json'));
  const text = path === undefined ? undefined : files.get(path);
  if (path === undefined || text === undefined) {
    throw new TypeError('The primitive ramp file is missing');
  }
  const color = parseTokenTree(text, path)['color'];
  if (color === undefined || isToken(color)) {
    throw new TypeError(`${path} has no color group`);
  }
  const hexOf = (member: Token | TokenTree | undefined): string => {
    const value = member !== undefined && isToken(member) ? member.$value : undefined;
    if (typeof value !== 'object' || !('hex' in value)) {
      throw new TypeError(`${path} has a color that is not a hex`);
    }
    return value.hex;
  };
  const hex = (family: string, g: number): string => {
    const group = color[family];
    return hexOf(group === undefined || isToken(group) ? undefined : group[String(g)]);
  };
  const white = hexOf(color['white']);
  const failures: RampFailure[] = [];
  const fail = (rule: string, family: string, detail: string): number => failures.push({ ramp: true, rule, family, detail });
  for (const family of Object.keys(color).filter((f) => f !== 'white' && f !== 'black')) {
    for (const a of GRADES) {
      const err = Math.abs(luminance(hex(family, a)) - TARGET_Y[a]) / TARGET_Y[a];
      if (err > TOLERANCE) {
        fail('luminance', family, `${family}.${a} is ${(err * 100).toFixed(2)} percent from its target, above ${TOLERANCE * 100} percent`);
      }
      for (const b of GRADES.filter((g) => g - a >= 40)) {
        const min = b - a >= 50 ? 4.5 : 3;
        const ratio = contrast(hex(family, a), hex(family, b));
        if (ratio < min) {
          fail(`grades ${min === 4.5 ? '50' : '40'} apart`, family, `${family}.${a} on ${family}.${b} is ${ratio.toFixed(2)}:1, below ${min}:1`);
        }
      }
      if (a >= 50 && contrast(white, hex(family, a)) < 4.5) {
        fail('white on grade 50 and darker', family, `white on ${family}.${a} is ${contrast(white, hex(family, a)).toFixed(2)}:1, below 4.5:1`);
      }
    }
  }
  return failures;
}

// files: a Map of output path to file text, as generateTokens returns it. Returns the failures: the semantic pairs
// below their minimum contrast (with the resolved colors and the ratio), and the ramp guarantees that do not hold.
// A pair whose token is missing is a failure too. `roles` are the token roles of the template, which name the pairs.
export function checkContrast(files: ReadonlyMap<string, string>, roles: TokenRoles): ContrastFailure[] {
  const maps = { light: loadMode(files, 'light'), dark: loadMode(files, 'dark') };
  const failures: ContrastFailure[] = [];
  for (const p of pairsOf(roles)) {
    if (p.optional && !maps[p.mode].has(p.fg) && !maps[p.mode].has(p.bg)) {
      continue;
    }
    if (!maps[p.mode].has(p.fg) || !maps[p.mode].has(p.bg)) {
      failures.push({ ...p, fgHex: null, bgHex: null, ratio: 0, missing: true });
      continue;
    }
    const fgHex = resolveColor(p.fg, maps[p.mode]).hex;
    const bgHex = resolveColor(p.bg, maps[p.mode]).hex;
    const ratio = contrast(fgHex, bgHex);
    if (ratio < p.min) {
      failures.push({ ...p, fgHex, bgHex, ratio });
    }
  }
  return [...failures, ...rampFailures(files)];
}

/** The sentence that says what a failure is. */
export function describeFailure(f: ContrastFailure): string {
  if (f.ramp) {
    return `Ramp guarantee (${f.rule}) does not hold: ${f.detail}.`;
  }
  if (f.missing) {
    return `Contrast pair in ${f.mode} mode cannot be checked: ${f.fg} or ${f.bg} does not exist.`;
  }
  return `Contrast in ${f.mode} mode: ${f.fg} (${f.fgHex}) on ${f.bg} (${f.bgHex}) is ${f.ratio.toFixed(2)}:1, below ${f.min}:1.`;
}
