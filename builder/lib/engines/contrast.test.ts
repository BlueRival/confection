import { describe, expect, it } from 'vitest';
import { parseConfig } from '../../config/parse-config.ts';
import { STOCK_FOLDER } from '../../pipeline/stock-folder.ts';
import { CONTRAST_PAIRS_ROLE, parseTokenRoles } from '../../pipeline/token-roles.ts';
import type { ContrastPair, TokenRoles } from '../../pipeline/token-roles.ts';
import { describeFailure } from './contrast.ts';
import type { ContrastFailure } from './contrast.ts';
import { checkContrast, generateTokens } from './index.ts';
import { HUE_DRIFTS, RAMP_CHROMAS } from '../../config/names.ts';
import { registryOf } from './registry.ts';

const registry = registryOf(STOCK_FOLDER);
const roles = parseTokenRoles(registry.text('token-roles.json'));
const FAMILIES = [
  { name: 'blue' },
  { name: 'red', anchor: '#B9473E' },
  { name: 'purple', anchor: '#984FA6' },
  { name: 'green', anchor: '#05893E' },
  { name: 'yellow', anchor: '#E6C13B' },
  { name: 'pink', anchor: '#D2557F' },
  { name: 'cyan', anchor: '#007E9A' },
  { name: 'slate' },
];
const config = parseConfig({
  color: { brand: [{ name: 'blue', hex: '#2557d6' }], families: FAMILIES, neutral: { name: 'slate', hueFrom: 'blue', tint: 'low' } },
  signature: { band: { style: 'gradient', stops: ['#112233', '#445566'] } },
});
const files: ReadonlyMap<string, string> = generateTokens(config, { templatePrefix: 'tp', prefix: 'zz', registry, tokenRoles: roles }).files;
const RAMPS = 'foundations/tokens/primitive/color-ramps.tokens.json';

/** The token roles with these contrast pairs in place of the stock ones. */
const withPairs = (pairs: readonly ContrastPair[]): TokenRoles => ({ ...roles, lists: { ...roles.lists, [CONTRAST_PAIRS_ROLE]: pairs } });
/** The token files with the ramp file text changed. */
const withRamps = (edit: (text: string) => string): ReadonlyMap<string, string> => new Map(files).set(RAMPS, edit(files.get(RAMPS) ?? ''));
/** The ramp file text with the hex that follows the keys in the order given replaced. */
const setHex = (text: string, keys: readonly string[], hex: string): string =>
  text.replace(new RegExp(`(${keys.map((key) => `"${key}": \\{`).join('[\\s\\S]*?')}[\\s\\S]*?"hex": ")#[0-9A-F]{6}`), `$1${hex}`);
const ramps = (keys: readonly string[], hex: string): ReadonlyMap<string, string> => withRamps((text) => setHex(text, keys, hex));
const NO_PAIRS = withPairs([]);
const rampFailures = (changed: ReadonlyMap<string, string>) => checkContrast(changed, NO_PAIRS);

describe('checkContrast of the generated tokens', () => {
  it('finds no failure in the tokens of a sound config', () => {
    expect(checkContrast(files, roles)).toEqual([]);
  });

  // The whole set of pairs, text on fills and states included, for a dark blue, a yellow and a pure blue in every choice of ramp.
  it.each(RAMP_CHROMAS.flatMap((chroma) => HUE_DRIFTS.map((hueDrift) => ({ chroma, hueDrift }))))(
    'finds none with a ramp of $chroma chroma and $hueDrift hue drift',
    (ramp) => {
      const failures = ['#0B2545', '#FFE600', '#0000FF'].flatMap((hex) => {
        const styled = { ...config, color: { ...config.color, brand: [{ name: 'blue', hex }], ramp } };
        return checkContrast(generateTokens(styled, { templatePrefix: 'tp', prefix: 'zz', registry, tokenRoles: roles }).files, roles);
      });
      expect(failures).toEqual([]);
    },
  );
});

describe('checkContrast of the pairs', () => {
  it('reports a pair below its minimum in each mode, with the resolved colors and the ratio', () => {
    const pair = { fg: 'color.text.primary', bg: 'color.text.primary', min: 4.5 };
    const failures = checkContrast(files, withPairs([pair]));
    expect(
      failures.map((f) => (f.ramp === undefined ? { mode: f.mode, ratio: f.ratio, same: f.fgHex === f.bgHex, optional: f.optional } : f)),
    ).toEqual([
      { mode: 'light', ratio: 1, same: true, optional: false },
      { mode: 'dark', ratio: 1, same: true, optional: false },
    ]);
  });

  it('keeps a pair that reaches its minimum out of the failures', () => {
    expect(checkContrast(files, withPairs([{ fg: 'color.text.primary', bg: 'color.background.canvas', min: 4.5 }]))).toEqual([]);
  });

  it('keeps a pair whose ratio is exactly its minimum out of the failures', () => {
    expect(checkContrast(files, withPairs([{ fg: 'color.text.primary', bg: 'color.text.primary', min: 1 }]))).toEqual([]);
  });

  it('checks each pair on the tokens of its own mode', () => {
    const failures = checkContrast(files, withPairs([{ fg: 'color.text.secondary', bg: 'color.background.canvas', min: 10 }]));
    expect(failures.map((f) => f.ramp === undefined && f.mode)).toEqual(['light']);
  });

  it('reports a pair with a token that does not exist as missing, with no colors', () => {
    const failures = checkContrast(files, withPairs([{ fg: 'color.text.nowhere', bg: 'color.background.canvas', min: 4.5 }]));
    expect(failures).toEqual(
      ['light', 'dark'].map((mode) => ({
        mode,
        fg: 'color.text.nowhere',
        bg: 'color.background.canvas',
        min: 4.5,
        optional: false,
        fgHex: null,
        bgHex: null,
        ratio: 0,
        missing: true,
      })),
    );
  });

  it('skips an optional pair when neither of its tokens exists', () => {
    expect(checkContrast(files, withPairs([{ fg: 'color.x.one', bg: 'color.x.two', min: 4.5, optional: true }]))).toEqual([]);
  });

  it('reports an optional pair as missing when only one of its tokens exists', () => {
    const failures = checkContrast(files, withPairs([{ fg: 'color.text.primary', bg: 'color.x.two', min: 4.5, optional: true }]));
    expect(failures.map((f) => f.ramp === undefined && f.missing === true && f.optional)).toEqual([true, true]);
  });
});

describe('checkContrast of the ramps', () => {
  it('reports a grade whose luminance is off its target, with how far off', () => {
    const failures = rampFailures(ramps(['blue', '5'], '#808080'));
    expect(failures[0]).toEqual({
      ramp: true,
      rule: 'luminance',
      family: 'blue',
      detail: 'blue.5 is 75.47 percent from its target, above 3 percent',
    });
  });

  it('reports grades that are 40 apart below 3 to 1 and grades 50 or more apart below 4.5 to 1', () => {
    const details = rampFailures(ramps(['blue', '5'], '#808080'))
      .filter((f) => f.ramp === true && f.rule.startsWith('grades'))
      .map((f) => f.ramp === true && [f.rule, f.detail]);
    expect(details).toEqual([
      ['grades 40 apart', 'blue.5 on blue.50 is 1.16:1, below 3:1'],
      ['grades 50 apart', 'blue.5 on blue.60 is 1.67:1, below 4.5:1'],
      ['grades 50 apart', 'blue.5 on blue.70 is 2.43:1, below 4.5:1'],
      ['grades 50 apart', 'blue.5 on blue.80 is 3.31:1, below 4.5:1'],
      ['grades 50 apart', 'blue.5 on blue.90 is 4.28:1, below 4.5:1'],
    ]);
  });

  it('requires 4.5 to 1 of grades exactly 50 apart', () => {
    const details = rampFailures(ramps(['blue', '10'], '#B8B8B8'))
      .filter((f) => f.ramp === true && f.rule.startsWith('grades') && f.detail.startsWith('blue.10 on blue.60'))
      .map((f) => f.ramp === true && f.detail);
    expect(details).toEqual(['blue.10 on blue.60 is 3.32:1, below 4.5:1']);
  });

  it('leaves a black token of the ramp file out of the ramp guarantees', () => {
    const black = '"black": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0, 0, 0], "hex": "#000000"}},';
    expect(rampFailures(withRamps((text) => text.replace('"white": {', `${black}"white": {`)))).toEqual([]);
  });

  it('reports white on a grade of 50 or darker that is below 4.5 to 1', () => {
    const failures = rampFailures(ramps(['white'], '#9A9A9A')).filter(
      (f) => f.ramp === true && f.family === 'blue' && f.rule === 'white on grade 50 and darker',
    );
    expect(failures.map((f) => f.ramp === true && f.detail)).toEqual([
      'white on blue.50 is 1.63:1, below 4.5:1',
      'white on blue.60 is 2.34:1, below 4.5:1',
      'white on blue.70 is 3.41:1, below 4.5:1',
    ]);
  });
});

describe('checkContrast of a ramp file that is not usable', () => {
  it('fails when the ramp file is missing, naming the problem', () => {
    const without = new Map(files);
    without.delete(RAMPS);
    expect(() => checkContrast(without, NO_PAIRS)).toThrow(new TypeError('The primitive ramp file is missing'));
  });

  it('fails when the ramp file has no color group', () => {
    expect(() =>
      checkContrast(
        withRamps(() => '{}'),
        NO_PAIRS,
      ),
    ).toThrow(new TypeError(`${RAMPS} has no color group`));
  });

  it('fails when a grade of a family is missing', () => {
    expect(() =>
      checkContrast(
        withRamps((text) => text.replace('"5": {', '"6": {')),
        NO_PAIRS,
      ),
    ).toThrow(new TypeError(`${RAMPS} has a color that is not a hex`));
  });
});

describe('describeFailure', () => {
  const pair = {
    mode: 'dark',
    fg: 'color.a',
    bg: 'color.b',
    min: 4.5,
    optional: false,
    fgHex: '#111111',
    bgHex: '#222222',
    ratio: 1.2345,
  } as const satisfies ContrastFailure;

  it('says what a pair that is below its minimum has', () => {
    expect(describeFailure(pair)).toBe('Contrast in dark mode: color.a (#111111) on color.b (#222222) is 1.23:1, below 4.5:1.');
  });

  it('says that a pair with a missing token cannot be checked', () => {
    expect(describeFailure({ ...pair, fgHex: null, bgHex: null, ratio: 0, missing: true })).toBe(
      'Contrast pair in dark mode cannot be checked: color.a or color.b does not exist.',
    );
  });

  it('says which ramp guarantee does not hold', () => {
    expect(describeFailure({ ramp: true, rule: 'luminance', family: 'blue', detail: 'blue.5 is off' })).toBe(
      'Ramp guarantee (luminance) does not hold: blue.5 is off.',
    );
  });
});
