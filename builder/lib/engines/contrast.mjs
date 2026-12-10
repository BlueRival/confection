// The contrast pairs of the design system, checked on the generated token files.
import { loadMode, resolveColor } from './tokens.mjs';
import { contrast, luminance } from './color.mjs';
import { GRADES, TARGET_Y, TOLERANCE } from './ramps.mjs';
import { parseTokenTree } from '../../boundaries/token-tree.ts';
import { CONTRAST_PAIRS_ROLE } from '../../pipeline/token-roles.ts';

const MODES = ['light', 'dark'];

// The pairs of the design system, in both modes: the tokens that the template names for the contrast pairs (the role `engines.contrast-pairs`).
function pairsOf(roles) {
  const pairs = roles.lists[CONTRAST_PAIRS_ROLE];
  return MODES.flatMap((mode) => pairs.map(({ fg, bg, min, optional }) => ({ mode, fg, bg, min, optional: optional ?? false })));
}

// The guarantees of the color ramps, from the primitive ramp file: every grade within the luminance tolerance, and
// the contrast between grades that are far enough apart.
function rampFailures(files) {
  const path = [...files.keys()].find((p) => p.endsWith('primitive/color-ramps.tokens.json'));
  const color = parseTokenTree(files.get(path), path).color;
  const hex = (family, g) => color[family][g].$value.hex;
  const white = color.white.$value.hex;
  const failures = [];
  const fail = (rule, family, detail) => failures.push({ ramp: true, rule, family, detail });
  for (const family of Object.keys(color).filter((f) => f !== 'white' && f !== 'black')) {
    for (const a of GRADES) {
      const err = Math.abs(luminance(hex(family, a)) - TARGET_Y[a]) / TARGET_Y[a];
      if (err > TOLERANCE) fail('luminance', family, `${family}.${a} is ${(err * 100).toFixed(2)} percent from its target, above ${TOLERANCE * 100} percent`);
      for (const b of GRADES.filter((g) => g - a >= 40)) {
        const min = b - a >= 50 ? 4.5 : 3;
        const ratio = contrast(hex(family, a), hex(family, b));
        if (ratio < min) fail(`grades ${min === 4.5 ? '50' : '40'} apart`, family, `${family}.${a} on ${family}.${b} is ${ratio.toFixed(2)}:1, below ${min}:1`);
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
export function checkContrast(files, roles) {
  const maps = { light: loadMode(files, 'light'), dark: loadMode(files, 'dark') };
  const failures = [];
  for (const p of pairsOf(roles)) {
    if (p.optional && !maps[p.mode].has(p.fg) && !maps[p.mode].has(p.bg)) continue;
    if (!maps[p.mode].has(p.fg) || !maps[p.mode].has(p.bg)) {
      failures.push({ ...p, fgHex: null, bgHex: null, ratio: 0, missing: true });
      continue;
    }
    const fgHex = resolveColor(p.fg, maps[p.mode]).hex;
    const bgHex = resolveColor(p.bg, maps[p.mode]).hex;
    const ratio = contrast(fgHex, bgHex);
    if (ratio < p.min) failures.push({ ...p, fgHex, bgHex, ratio });
  }
  return [...failures, ...rampFailures(files)];
}

export function describeFailure(f) {
  if (f.ramp) return `Ramp guarantee (${f.rule}) does not hold: ${f.detail}.`;
  if (f.missing) return `Contrast pair in ${f.mode} mode cannot be checked: ${f.fg} or ${f.bg} does not exist.`;
  return `Contrast in ${f.mode} mode: ${f.fg} (${f.fgHex}) on ${f.bg} (${f.bgHex}) is ${f.ratio.toFixed(2)}:1, below ${f.min}:1.`;
}
