// The colors the design system supports for an icon, as one list. The Iconography page and the Icon item read this list, so both offer the same colors.
// An entry has an id, a label a person reads, the token it stands for (null for the text color around the icon, which sets nothing), and the ready class of
// the icon item (null where the item has none: the color is then set with the CSS `color` declaration).
// The fixed entries are named here. The brand colors are read from the tokens that the page already loads, so a system gets the colors its brand has.

export interface IconColor {
  id: string;
  label: string;
  token: string | null;
  className: string | null;
}

export interface IconColorLines {
  declaration: string | null;
  markup: string;
}

// The status colors have a ready class each (css-elements/src/media/icon/icon.css). So has the brand text color.
const FIXED: readonly IconColor[] = [
  { id: 'current', label: 'Text color', token: null, className: null },
  { id: 'text-secondary', label: 'Secondary text', token: 'color.text.secondary', className: null },
  { id: 'text-brand', label: 'Brand text', token: 'color.text.brand', className: 'bx-icon--brand' },
  ...['success', 'warning', 'error', 'info'].map((status): IconColor => ({
    id: status, label: `${status.charAt(0).toUpperCase()}${status.slice(1)} status`, token: `color.status.${status}.icon`, className: `bx-icon--${status}`,
  })),
];

const BRAND = 'color.brand.';
// The group `official` holds the source values of the brand, a record and not colors of the system.
const SOURCE_VALUES = `${BRAND}official.`;

// One entry for each brand color token, in the order of the tokens. A brand may group its colors (color.brand.<group>.<name>), so the name is
// everything after color.brand.
const brandEntries = (tokens: Readonly<Record<string, string>>): IconColor[] => Object.keys(tokens)
  .filter((name) => name.startsWith(BRAND) && !name.startsWith(SOURCE_VALUES))
  .map((token): IconColor => {
    const name = token.slice(BRAND.length).replace(/\./g, ' ');
    return { id: `brand-${name.replace(/ /g, '-')}`, label: `Brand ${name}`, token, className: null };
  });

/** The colors for an icon: the fixed entries, then one for each brand color token of `tokens` (a flat map from token name to value). It never changes `tokens`. */
export const iconColors = (tokens: Readonly<Record<string, string>>): IconColor[] => [...FIXED, ...brandEntries(tokens)];

/** The custom property that holds a token: the dots of the name become hyphens, with the prefix of the system. */
export const cssVar = (token: string): string => `--bx-${token.replace(/\./g, '-')}`;

/**
 * What a reader writes to get the color: the declaration (null for the text color, which sets nothing) and the class attribute of the icon, with the
 * ready class where the icon item has one.
 */
export const iconColorLines = (entry: IconColor): IconColorLines => ({
  declaration: entry.token ? `color: var(${cssVar(entry.token)});` : null,
  markup: `class="${['bx-icon', entry.className].filter(Boolean).join(' ')}"`,
});
