// The tokens of the sets of chart colors: one group for each set (`color.dataviz.palette.<set>`), with the same names inside that every chart reads
// (`categorical.1`, `status.good`, `scale.9`). The names that a chart reads by itself hold the set that the config chose.
import { CHART_PALETTES } from '../../config/names.ts';
import { chartPalettes, STATES } from './chart-palettes.ts';
import type { ChartPalette, PaletteName } from './chart-palettes.ts';
import { roleToken } from './color.table.ts';
import type { Context, Entry, Mode, Value } from './color.table.ts';
import { entryAt, hexOf, pickOn, stateHex } from './color.words.ts';
import { dtcgColor, luminance } from './color.ts';
import { colorAt, toneOf } from './ramps.ts';
import { known } from '../../pipeline/known.ts';

const SERIES = [1, 2, 3, 4, 5, 6, 7, 8] as const;
const STEPS = [1, 2, 3, 4, 5, 6, 7, 8, 9] as const;

const USE: Readonly<Record<PaletteName, string>> = {
  standard: 'eight hues that are easy to tell apart',
  brand: 'the colors of the brand first',
  vivid: 'the standard hues with more color',
  muted: 'the standard hues with less color',
  contrast: 'the standard hues at 4.5:1 or more on the page',
  monochrome: 'shades of the main color',
  grayscale: 'shades of gray',
};

type Named = readonly (readonly [name: string, hex: string])[];
type Values = Map<string, Value>;
interface PaletteToken {
  readonly path: string;
  readonly desc: string;
}

// The colors of a set by the names that a chart reads.
const named = ({ series, states, directions, scale }: ChartPalette): Named => [
  ...series.map((hex, i) => [`categorical.${i + 1}`, hex] as const),
  ...STATES.map((state) => [`status.${state}`, states[state]] as const),
  ['direction.up', directions.up],
  ['direction.down', directions.down],
  ...scale.map((hex, i) => [`scale.${i + 1}`, hex] as const),
];

// The colors that the table gives, which are the standard set.
function standardOf(at: (name: string) => string): ChartPalette {
  const [good, caution, serious, bad, info, neutral] = STATES.map((state) => at(`status.${state}`));
  const missing = 'The chart colors have no color for a state';
  return {
    series: SERIES.map((n) => at(`categorical.${n}`)),
    states: {
      good: known(good, missing),
      caution: known(caution, missing),
      serious: known(serious, missing),
      bad: known(bad, missing),
      info: known(info, missing),
      neutral: known(neutral, missing),
    },
    directions: { up: at('direction.up'), down: at('direction.down') },
    scale: STEPS.map((n) => at(`scale.${n}`)),
  };
}

/** Adds the value of every token of every set to the values of a theme, gives the names that a chart reads the set of the config, and returns the new tokens. */
export function addPalettes(values: Values, mode: Mode, ctx: Context): PaletteToken[] {
  const root = roleToken(ctx, 'engines.dataviz');
  const at = (path: string): string => hexOf(ctx, known(values.get(path), `The semantic role table has no value for ${path}`));
  // A chart stands on the page or on a card. The one that is closer to the colors of the charts decides.
  const grounds = [at('color.background.canvas'), at('color.background.surface')].toSorted((a, b) => luminance(a) - luminance(b));
  const page = known(mode === 'light' ? grounds[0] : grounds[1], 'A theme has a page and a surface');
  const standard = standardOf((name) => at(`${root}.${name}`));
  const sets = chartPalettes({ ...standard, page, brand: ctx.cfg.brand.map(({ hex }) => hex) });
  const own = new Map(values);
  return CHART_PALETTES.flatMap((set) => {
    const put = (name: string, made: Value): PaletteToken => {
      const path = `${root}.palette.${set}.${name}`;
      // A color that is the one of the table keeps its value, which names its primitive color.
      const stock = own.get(`${root}.${name}`);
      const value = stock !== undefined && hexOf(ctx, stock) === hexOf(ctx, made) ? stock : made;
      values.set(path, value);
      if (set === ctx.cfg.chartPalette) {
        values.set(`${root}.${name}`, value);
      }
      return { path, desc: `The color \`${name}\` of the chart palette ${set}: ${USE[set]}.` };
    };
    const colors = named(sets[set]);
    const labels = sets[set].series.map((hex, i) => put(`on-categorical.${i + 1}`, pickOn(ctx, ['{color.white}', '{color.black}'], [hex])));
    return [...colors.map(([name, hex]) => put(name, dtcgColor(hex))), ...labels];
  });
}

/** The color between caution and bad in each theme: the hue, the strength and the lightness halfway between them. */
export function decideSerious(ctx: Context, table: ReadonlyMap<string, Entry>): Record<string, Value> {
  const between = (mode: Mode): Value => {
    const hexes = ['caution', 'bad'].map((state) => stateHex(ctx, entryAt(table, `${roleToken(ctx, 'engines.dataviz')}.status.${state}`), mode));
    const [caution, bad] = [known(hexes[0], 'caution'), known(hexes[1], 'bad')];
    const [one, other] = [toneOf(caution), toneOf(bad)];
    // The shorter way round the color wheel.
    const turn = (((other.h ?? 0) - (one.h ?? 0) + 540) % 360) - 180;
    const tone = { c: (one.c + other.c) / 2, h: ((one.h ?? 0) + turn / 2 + 360) % 360 };
    return dtcgColor(colorAt(tone, Math.sqrt(luminance(caution) * luminance(bad))));
  };
  return { $seriousMark: between('light'), $seriousMarkDark: between('dark') };
}
