// The sets of colors of the charts and the status displays, made from the colors of the brand and the eight standard hues. Every color of a set that stands for data has at
// least 3:1 on the page, and each series can be told from the one before it, also by a person who sees red and green alike.
import type { CHART_PALETTES } from '../../config/names.ts';
import { colorBlindDistance, seenDistance } from './color-vision.ts';
import { contrast, luminance } from './color.ts';
import { TARGET_Y, colorAt, toneOf } from './ramps.ts';
import type { Grade, Tone } from './ramps.ts';

export type PaletteName = (typeof CHART_PALETTES)[number];

/** The states that a status color stands for. */
export const STATES = ['good', 'caution', 'serious', 'bad', 'info', 'neutral'] as const;
type State = (typeof STATES)[number];
type States = Readonly<Record<State, string>>;

/** The two directions from zero, which are not good or bad. */
type Directions = { readonly up: string; readonly down: string };

/** One set of colors in one theme: the series in their order, the states, the two directions, and the steps of a scale from the least to the most. */
export interface ChartPalette {
  readonly series: readonly string[];
  readonly states: States;
  readonly directions: Directions;
  readonly scale: readonly string[];
}

/** What the sets are made from in one theme. `brand` holds the colors of the brand, the main one first. */
export interface PaletteSources extends ChartPalette {
  readonly page: string;
  readonly brand: readonly string[];
}

const COUNT = 8;
const MIN_MARK = 3;
const MIN_STRONG = 4.5;
const SIDE_BY_SIDE = { seen: 15, colorBlind: 8 };
/** More chroma than any screen shows, so the color takes the most that fits. */
const FULL = 0.4;
/** The share of its chroma that a calm color keeps. */
const CALM = 0.6;
/** Below this chroma a color of the brand reads as a gray, which stands for no series. */
const GRAY = 0.04;

const isLight = (page: string): boolean => luminance(page) > 0.18;

// The luminance at which a color has this contrast on the page.
const limitOn = (page: string, min: number): number => {
  const y = luminance(page);
  return isLight(page) ? (y + 0.05) / min - 0.05 : (y + 0.05) * min - 0.05;
};

// The color itself when it can be seen on the page, or else the same hue at the closest lightness that can.
function fitted(hex: string, page: string, min = MIN_MARK): string {
  if (contrast(hex, page) >= min) {
    return hex;
  }
  // A little beyond the limit, because a color has whole numbers.
  const limit = limitOn(page, min);
  return colorAt(toneOf(hex), isLight(page) ? limit * 0.97 : limit * 1.03);
}

// The same color with another chroma. A gray has none to change.
const withChroma = (hex: string, change: (chroma: number) => number): string => {
  const { c, h } = toneOf(hex);
  return c < GRAY ? hex : colorAt({ c: change(c), h }, luminance(hex));
};

// Every color of a set, changed the same way.
const mapped = ({ series, states, directions, scale }: ChartPalette, change: (hex: string) => string): ChartPalette => ({
  series: series.map(change),
  states: {
    good: change(states.good),
    caution: change(states.caution),
    serious: change(states.serious),
    bad: change(states.bad),
    info: change(states.info),
    neutral: change(states.neutral),
  },
  directions: { up: change(directions.up), down: change(directions.down) },
  scale: scale.map(change),
});

const standOut = (one: string, other: string): boolean =>
  seenDistance(one, other) >= SIDE_BY_SIDE.seen && colorBlindDistance(one, other) >= SIDE_BY_SIDE.colorBlind;

const least = (hex: string, chosen: readonly string[]): number =>
  Math.min(...chosen.map((one) => Math.min(seenDistance(hex, one), colorBlindDistance(hex, one) * 1.5)));

// The next color: of those that stand out from the last one, the one that is farthest from all before it.
function nextColor(pool: readonly string[], chosen: readonly string[]): string | undefined {
  const last = chosen.at(-1);
  const fits = pool.filter((hex) => !chosen.includes(hex) && (last === undefined || standOut(hex, last)));
  return fits.toSorted((a, b) => least(b, chosen) - least(a, chosen))[0];
}

// The colors of the brand that stand for data, each as the brand states it where the page allows it, without one that looks like another before it.
function ownColors({ brand, page }: PaletteSources): string[] {
  const own: string[] = [];
  for (const hex of brand.filter((one) => toneOf(one).c >= GRAY)) {
    const color = fitted(hex, page);
    if (own.length < COUNT && own.every((one) => seenDistance(one, color) >= SIDE_BY_SIDE.seen)) {
      own.push(color);
    }
  }
  return own;
}

// The luminances that a mark may have on the page, from the closest to the limit to the farthest.
function levels(page: string, count: number): number[] {
  const near = limitOn(page, MIN_MARK) * (isLight(page) ? 0.95 : 1.05);
  const far = isLight(page) ? 0.012 : 0.85;
  // Even steps of the cube root look even.
  return Array.from({ length: count }, (_, i) => (Math.cbrt(near) + ((Math.cbrt(far) - Math.cbrt(near)) * i) / (count - 1)) ** 3);
}

// The colors of the brand, then standard hues and shades of the brand, each chosen to stand apart from those before it.
function brandSeries(from: PaletteSources): string[] {
  const own = ownColors(from);
  const shades = own.flatMap((hex) => levels(from.page, 4).map((y) => colorAt(toneOf(hex), y)));
  const pool = [...own, ...from.series.map((hex) => fitted(hex, from.page)), ...shades];
  const chosen: string[] = [];
  while (chosen.length < COUNT) {
    const rest = own.filter((hex) => !chosen.includes(hex));
    const next = nextColor(rest, chosen) ?? nextColor(pool, chosen);
    if (next === undefined) {
      break;
    }
    chosen.push(next);
  }
  return chosen;
}

// The order in which shades of one hue are used, so that neighbors are at least three steps apart.
const SHADE_ORDER = [5, 1, 4, 7, 2, 6, 3, 0];

const at = (values: readonly number[], index: number): number => values[index] ?? 0;

/** Shades of one hue. A state is stronger the worse it is, and the series go from one end of the shades to the other and back. */
function shadesOf(tone: Tone, page: string): ChartPalette {
  const steps = levels(page, COUNT);
  const color = (index: number): string => colorAt(tone, at(steps, index));
  const grades: readonly Grade[] = [5, 10, 20, 30, 40, 50, 60, 70, 80];
  return {
    series: SHADE_ORDER.map(color),
    states: {
      good: color(0),
      info: color(1),
      caution: color(3),
      serious: color(5),
      bad: color(7),
      neutral: colorAt({ c: 0, h: undefined }, at(steps, 0)),
    },
    directions: { up: color(6), down: color(1) },
    scale: (isLight(page) ? grades : grades.toReversed()).map((grade) => colorAt(tone, TARGET_Y[grade])),
  };
}

// A color at another lightness, with enough color to be told from a gray.
const level = (hex: string, y: number): string => colorAt({ c: Math.max(toneOf(hex).c, 0.12), h: toneOf(hex).h }, y);

// The standard hues at two levels in turn, both far from the page.
function strong(from: PaletteSources): ChartPalette {
  const limit = limitOn(from.page, MIN_STRONG);
  const [near, far] = isLight(from.page) ? [limit * 0.9, limit * 0.25] : [limit * 1.15, Math.min(0.8, limit * 2.6)];
  const { series, states, directions, scale } = from;
  return {
    series: series.map((hex, i) => level(hex, i % 2 === 0 ? far : near)),
    states: {
      good: level(states.good, near),
      caution: level(states.caution, near),
      serious: level(states.serious, far),
      bad: level(states.bad, far),
      info: level(states.info, near),
      neutral: colorAt({ c: 0, h: undefined }, near),
    },
    directions: { up: level(directions.up, far), down: level(directions.down, near) },
    scale,
  };
}

// The standard hues with the most color that a screen shows.
const colorful = (standard: ChartPalette, page: string): ChartPalette => ({
  ...mapped(standard, (hex) =>
    fitted(
      withChroma(hex, () => FULL),
      page,
    ),
  ),
  scale: standard.scale,
});

// The standard hues with less color. Calm colors look more alike, so a series that is too close to the one before it takes another lightness.
function calm(from: PaletteSources): ChartPalette {
  const all = {
    ...mapped(from, (hex) =>
      fitted(
        withChroma(hex, (chroma) => chroma * CALM),
        from.page,
      ),
    ),
    scale: from.scale.map((hex) => withChroma(hex, (chroma) => chroma * CALM)),
  };
  const series: string[] = [];
  for (const hex of all.series) {
    const last = series.at(-1);
    const options = [hex, ...levels(from.page, COUNT).map((y) => colorAt(toneOf(hex), y))];
    series.push(options.find((one) => last === undefined || standOut(one, last)) ?? hex);
  }
  return { ...all, series };
}

type Palettes = Readonly<Record<PaletteName, ChartPalette>>;

function madePalettes(from: PaletteSources): Palettes {
  const { page } = from;
  const seen = (hex: string): string => fitted(hex, page);
  // The steps of a scale start close to the page, as an amount of nothing does.
  const standard = { ...mapped(from, seen), scale: from.scale };
  const sources = { ...from, ...standard };
  const main = from.brand.find((hex) => toneOf(hex).c >= GRAY) ?? from.brand[0] ?? '#000000';
  return {
    standard,
    brand: { ...standard, series: brandSeries(sources) },
    vivid: colorful(standard, page),
    muted: calm(sources),
    contrast: strong(sources),
    monochrome: shadesOf(toneOf(main), page),
    grayscale: shadesOf({ c: 0, h: undefined }, page),
  };
}

// Finding colors that stand apart is slow, and the brand builder makes the theme again for every change of a font or a corner, which changes no color.
// So the sets that were made last are kept: a few, because a theme has a light and a dark mode.
const KEPT = 8;
const kept = new Map<string, Palettes>();

/** Every set of colors in one theme. */
export function chartPalettes(from: PaletteSources): Palettes {
  const key = JSON.stringify(from);
  const made = kept.get(key) ?? madePalettes(from);
  kept.set(key, made);
  const [oldest = key] = kept.keys();
  if (kept.size > KEPT) {
    kept.delete(oldest);
  }
  return made;
}
