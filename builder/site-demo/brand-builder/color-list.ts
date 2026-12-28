// The colors of a brand as the brand builder lists them: each color once, with its name, its code, and what the built library uses it for.
import { z } from 'zod';
import { PALETTE_LABELS } from './fields.ts';
import type { NamedColor } from './preview-of.ts';

export interface ListedColor extends NamedColor {
  /** What the library uses the color for. A shade that waits for a use has none. */
  readonly uses: readonly string[];
}

/** What the list is made from. */
export interface ColorFacts {
  /** The eight color families, the primary one first. */
  readonly families: readonly NamedColor[];
  /** The colors that the brand file states, in its order. */
  readonly stated: readonly string[];
  /** The color of each setting of color.palette, and of each use in OTHER_USES, in one mode. */
  readonly palette: Readonly<Record<string, string>>;
  /** The scales of the families and the single colors, by their names in the stock. */
  readonly scales: z.infer<typeof scalesSchema>;
  /** The own names of families that the stock calls something else. */
  readonly renamed: Readonly<Record<string, string>>;
}

export const scalesSchema = z.record(z.string(), z.union([z.string(), z.record(z.string(), z.json())]));
const scaleSchema = z.record(z.string(), z.string());

/** The uses that no setting of color.palette stands for, by the token that shows them. */
export const OTHER_USES: Readonly<Record<string, string>> = {
  link: 'color.text.link',
  visited: 'color.text.link-visited',
};
const LABELS: Readonly<Record<string, string>> = {
  ...PALETTE_LABELS,
  primary: 'Main button',
  onPrimary: 'Text on the main button',
  accent: 'Accent button',
  link: 'Links',
  visited: 'Visited links',
};

// The list starts with this many colors on show: the brand colors, then the colors of these uses.
const MOST_SHOWN = 6;
// A black and white brand has fewer of them, and shows other colors in use beside them.
const FEWEST_SHOWN = 4;
const SHOWN_USES = ['primary', 'accent', 'brand', 'page', 'text', 'link'].map((setting) => LABELS[setting] ?? setting);

/** Keys of the scales that are no color family: the brand colors, which are the families' own, and the fixed colors of charts. */
const NO_FAMILY: ReadonlySet<string> = new Set(['brand', 'chart']);
const RANKS = ['Primary brand color', 'Secondary brand color'];
const HEX = /^#[0-9A-F]{6}$/u;

const capital = (name: string): string => `${name.charAt(0).toUpperCase()}${name.slice(1)}`;

function shadesOf({ scales, renamed }: ColorFacts): readonly NamedColor[] {
  return Object.entries(scales)
    .filter(([key]) => !NO_FAMILY.has(key))
    .flatMap(([key, scale]) => {
      const name = capital(renamed[key] ?? key);
      return typeof scale === 'string'
        ? [{ name, hex: scale }]
        : Object.entries(scaleSchema.parse(scale)).map(([shade, hex]) => ({ name: `${name} ${shade}`, hex }));
    });
}

// The primary color leads, also when the brand file states it at another place.
function ranksOf({ families, stated }: ColorFacts): readonly (readonly [use: string, hex: string])[] {
  const ranked = [...new Set([families[0]?.hex ?? '', ...stated])];
  return ranked.map((hex, index) => [RANKS[index] ?? `Brand color ${index + 1}`, hex]);
}

function usesByColor(facts: ColorFacts): ReadonlyMap<string, readonly string[]> {
  const uses = [...ranksOf(facts), ...Object.entries(facts.palette).map(([setting, hex]) => [LABELS[setting] ?? setting, hex] as const)];
  const byColor = Map.groupBy(
    uses.filter(([, hex]) => HEX.test(hex)),
    ([, hex]) => hex,
  );
  return new Map([...byColor].map(([hex, entries]) => [hex, entries.map(([use]) => use)]));
}

/** The colors of a brand in three parts. No color is in two of them. */
export interface ColorList {
  /** The few that say the most about the brand. */
  readonly main: readonly ListedColor[];
  /** The other colors that the library uses. */
  readonly used: readonly ListedColor[];
  /** The shades that the library does not use for one purpose. */
  readonly others: readonly ListedColor[];
}

function mainOf(used: readonly ListedColor[], brandColors: number): ReadonlySet<ListedColor> {
  const byUse = SHOWN_USES.flatMap((use) => used.filter(({ uses }) => uses.includes(use)));
  const first = new Set([...used.slice(0, brandColors), ...byUse]);
  return new Set([...new Set([...first, ...used])].slice(0, Math.max(FEWEST_SHOWN, Math.min(MOST_SHOWN, first.size))));
}

/** The colors in use, each with all its uses, and then the other shades. */
export function colorList(facts: ColorFacts): ColorList {
  const uses = usesByColor(facts);
  const names = new Map<string, string>();
  for (const { name, hex } of [...facts.families.map((one) => ({ ...one, name: capital(one.name) })), ...shadesOf(facts)]) {
    names.set(hex, names.get(hex) ?? name);
  }
  const unnamed = [...uses.keys()].filter((hex) => !names.has(hex));
  const used = [...uses].map(([hex, its]) => ({ name: names.get(hex) ?? `Custom color ${unnamed.indexOf(hex) + 1}`, hex, uses: its }));
  const others = [...names].filter(([hex]) => !uses.has(hex)).map(([hex, name]) => ({ name, hex, uses: [] }));
  const main = mainOf(used, ranksOf(facts).length);
  return { main: [...main], used: used.filter((color) => !main.has(color)), others };
}
