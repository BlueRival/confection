// The colors that confection makes from those of the visitor, one for each use, for light and for dark pages. The visitor can set any of them, which
// writes it in color.palette of the brand file. A color that was set this way is marked, and it is checked against the colors it stands with.
import { PALETTE_COLORS } from '../../config/names.ts';
import { contrast } from '../../lib/engines/color.ts';
import { MIN_FILL } from '../../lib/engines/color.decisions.ts';
import { valueAt, withValues } from './brand-file.ts';
import type { Brand } from './brand-file.ts';

export type Mode = 'light' | 'dark';
type Name = (typeof PALETTE_COLORS)[number];

/** What each color is called in the builder. */
export const MADE_LABELS: Readonly<Record<Name, string>> = {
  page: 'Page background',
  surface: 'Cards and fields',
  raised: 'Menus and dialogs',
  quiet: 'Shaded areas',
  brand: 'Header and footer',
  text: 'Main text',
  mutedText: 'Hints and captions',
  line: 'Dividing lines',
  outline: 'Field borders',
  primary: 'Main buttons',
  onPrimary: 'Text on main buttons',
  selected: 'Selected items',
  accent: 'Accent buttons',
  success: 'Success messages',
  warning: 'Warning messages',
  error: 'Error messages',
  info: 'Information messages',
};

/** The colors whose name is one thing, for the verb of a sentence. */
const ONE_THING: ReadonlySet<Name> = new Set(['page', 'text', 'onPrimary']);

export interface MadeColor {
  readonly name: string;
  readonly label: string;
  readonly hex: string;
  /** Whether the visitor set the color: the brand file states it, and not as the brand file that they started with does. */
  readonly changed: boolean;
  /** Why a color that the brand file states may not work with the others. */
  readonly clash?: string;
}

/** Text needs this contrast with what it stands on, and a shape that has to be seen needs the lower one (WCAG 2.2, level AA). */
const FOR_TEXT = 4.5;
const FOR_SHAPES = 3;

/**
 * One color on another, with the contrast that the two need.
 *
 * `fill`: buttons and the four kinds of messages. The text on a fill carries it, so its shape only has to show on the page: it needs the contrast
 * that the build itself asks of the fills it makes. The warning yellow that confection makes has 1.7 on a white page.
 *
 * `shape`: a fill whose color is also that of shapes when the brand file states it. The focus ring and a checked box take the stated color of the
 * main buttons, and the border of a field with an error takes the stated color of error messages. So a stated one needs the contrast of a shape.
 * One that confection makes is a fill only: for the shapes it picks other shades.
 */
type Pair = readonly [front: Name, back: Name, least: number | 'fill' | 'shape'];

const PAIRS: readonly Pair[] = [
  ...(['page', 'surface', 'raised', 'quiet', 'selected'] as const).map((back): Pair => ['text', back, FOR_TEXT]),
  ...(['page', 'surface'] as const).map((back): Pair => ['mutedText', back, FOR_TEXT]),
  ['onPrimary', 'primary', FOR_TEXT],
  ...(['page', 'surface'] as const).map((back): Pair => ['outline', back, FOR_SHAPES]),
  ...(['primary', 'error'] as const).map((front): Pair => [front, 'page', 'shape']),
  ...(['accent', 'success', 'warning', 'info'] as const).map((front): Pair => [front, 'page', 'fill']),
];

const HEX = /^#[0-9a-f]{6}$/iu;

/** A color of one mode. */
export interface Place {
  readonly mode: Mode;
  readonly name: string;
}

/** A pair of colors that have too little contrast. */
interface Clash {
  readonly front: Name;
  readonly back: Name;
  readonly least: number;
}

/** The mode of a palette, the colors of it that the brand file states, and those among them that the visitor set. */
export interface Checked {
  readonly mode: Mode;
  readonly stated: ReadonlySet<string>;
  readonly yours: ReadonlySet<string>;
}

function clashOf([front, back, need]: Pair, palette: Readonly<Record<string, string>>, { mode, stated }: Checked): Clash | undefined {
  const [on, under] = [palette[front] ?? '', palette[back] ?? ''];
  const asShape = need === 'shape' && stated.has(front) ? FOR_SHAPES : MIN_FILL[mode];
  const least = typeof need === 'number' ? need : asShape;
  return !HEX.test(on) || !HEX.test(under) || contrast(on, under) >= least ? undefined : { front, back, least };
}

const listed = (labels: readonly string[]): string =>
  labels.length < 2 ? labels.join('') : `${labels.slice(0, -1).join(', ')} and ${labels.at(-1)}`;
const within = (name: Name): string => MADE_LABELS[name].toLowerCase();
const startOf = (text: string): string => text.charAt(0).toUpperCase() + text.slice(1);

/** A color that a sentence is about, and whether the visitor set it. */
interface About {
  readonly name: Name;
  readonly yours: boolean;
}

/**
 * One sentence for the pairs of a color that need the same contrast: what is hard to read or to see, on what, with the code of the color. Only a
 * color that the visitor set is called so: that of a theme, or of a file that they opened, is not their doing.
 */
function sentenceOf({ name, yours }: About, clashes: readonly Clash[], palette: Readonly<Record<string, string>>): string {
  const [first] = clashes;
  const what = first?.least === FOR_TEXT ? 'hard to read' : 'hard to see';
  if (first?.front === name) {
    const backs = listed(clashes.map(({ back }) => within(back)));
    return `${MADE_LABELS[name]} (${palette[name]}) ${ONE_THING.has(name) ? 'is' : 'are'} ${what} on the ${backs}.`;
  }
  const fronts = clashes.map(({ front }) => front);
  const [only = name] = fronts;
  const verb = fronts.length === 1 && ONE_THING.has(only) ? 'is' : 'are';
  return `${startOf(listed(fronts.map(within)))} ${verb} ${what} on the ${within(name)}${yours ? ' you set' : ''} (${palette[name]}).`;
}

/** What may not work in a palette, by the name of each color that is part of it: one sentence for each kind of pair. */
export function clashesOf(palette: Readonly<Record<string, string>>, checked: Checked): ReadonlyMap<string, readonly string[]> {
  const found = PAIRS.map((pair) => clashOf(pair, palette, checked)).filter((clash) => clash !== undefined);
  const names = new Set(found.flatMap(({ front, back }) => [front, back]));
  return new Map(
    [...names].map((name) => {
      const groups = Map.groupBy(
        found.filter(({ front, back }) => front === name || back === name),
        ({ front, least }) => `${front === name}-${least}`,
      );
      return [name, [...groups.values()].map((clashes) => sentenceOf({ name, yours: checked.yours.has(name) }, clashes, palette))];
    }),
  );
}

const statedAt = (brand: Brand, mode: Mode, name: string): boolean => valueAt(brand, `color.palette.${mode}.${name}`) !== undefined;

/** The code of a color that a brand file states for the pages of one mode, in capital letters. */
function codeAt(brand: Brand, { mode, name }: Place): string | undefined {
  const code = valueAt(brand, `color.palette.${mode}.${name}`);
  return typeof code === 'string' ? code.toUpperCase() : undefined;
}

/** The brand file as it is, and the one that the visitor started with: a theme, a file that they opened, or a new brand. */
export interface Files {
  readonly brand: Brand;
  readonly began: Brand;
}

/**
 * The colors of one mode in the order of the builder: each with whether the visitor set it, and for those that the brand file states what may not
 * work. A color that the file had when the visitor started is not one that they set.
 */
export function madeColors({ brand, began }: Files, mode: Mode, palette: Readonly<Record<string, string>>): readonly MadeColor[] {
  const isChanged = (name: string): boolean => statedAt(brand, mode, name) && codeAt(brand, { mode, name }) !== codeAt(began, { mode, name });
  const yours = new Set<string>(PALETTE_COLORS.filter(isChanged));
  const stated = new Set<string>(PALETTE_COLORS.filter((name) => statedAt(brand, mode, name)));
  const clashes = clashesOf(palette, { mode, stated, yours });
  return PALETTE_COLORS.map((name) => {
    const clash = stated.has(name) ? clashes.get(name)?.join(' ') : undefined;
    return { name, label: MADE_LABELS[name], hex: palette[name] ?? '', changed: yours.has(name), ...(clash === undefined ? {} : { clash }) };
  });
}

/** The palette that confection makes for a brand file in one mode. */
export type MadeFor = (brand: Brand, mode: Mode) => Readonly<Record<string, string>>;

const at = ({ mode }: Place, color: string): string => `color.palette.${mode}.${color}`;

// The text on the main buttons is stated with their color only, so the color of the buttons goes with it when it is the one
// that confection makes anyway: it was written for the text, and it is no choice of the visitor.
function withoutOnPrimary(brand: Brand, place: Place, madeFor: MadeFor): Brand {
  const bare = withValues(brand, { [at(place, 'onPrimary')]: undefined, [at(place, 'primary')]: undefined });
  const isMade = madeFor(bare, place.mode)['primary'] === valueAt(brand, at(place, 'primary'));
  return isMade ? bare : withValues(brand, { [at(place, 'onPrimary')]: undefined });
}

/**
 * Gives the function that writes one color into a brand file as the visitor set it, or with undefined restores it: to the color of the brand file
 * that the visitor started with, or, when that file states none, to the one that confection makes.
 * The build takes the text on the main buttons only together with their color, so the two are written together and go together.
 */
export function madeWith(madeFor: MadeFor, began: Brand): (brand: Brand, place: Place, hex: string | undefined) => Brand {
  return (brand, place, set) => {
    const { mode, name } = place;
    const hex = set ?? codeAt(began, place);
    if (name === 'onPrimary' && hex === undefined) {
      return withoutOnPrimary(brand, place, madeFor);
    }
    if (name === 'onPrimary' && !statedAt(brand, mode, 'primary')) {
      return withValues(brand, { [at(place, 'primary')]: madeFor(brand, mode)['primary'], [at(place, 'onPrimary')]: hex });
    }
    if (name === 'primary' && hex === undefined) {
      return withValues(brand, { [at(place, 'onPrimary')]: undefined, [at(place, 'primary')]: undefined });
    }
    return withValues(brand, { [at(place, name)]: hex });
  };
}
