// The markers of a list and of the lists inside it. The setting `markers` has one entry for each level, split by spaces: the name of an icon, a character,
// or a style of number. The outer list writes them as custom properties, and the list at each level takes the one of its level (the stylesheets of the lists).
import { MIRRORED } from './icon/icon';
import { ICON_PATHS } from './icon/icon-paths';

const DRAWINGS: Readonly<Record<string, string | undefined>> = ICON_PATHS;
const NUMBERS: Readonly<Record<string, string | undefined>> = {
  '1': 'decimal',
  a: 'lower-alpha',
  i: 'lower-roman',
  A: 'upper-alpha',
  I: 'upper-roman',
};

/** The deepest level with a marker of its own. A list below it looks like this one. */
const DEEPEST = 3;
const LISTS = 'cf-unordered-list, cf-ordered-list, .cf-unordered-list, .cf-ordered-list';

export type MarkerStyles = Readonly<Record<string, string>>;

// An icon as a picture, which cannot read the custom properties of the page, so their values are written into it.
function pictureOf(drawing: string, isTurned: boolean, valueOf: (property: string) => string): string {
  const stroke = `stroke-width="${valueOf('--cf-icon-stroke-width')}" stroke-linecap="${valueOf('--cf-icon-line-cap')}" stroke-linejoin="${valueOf('--cf-icon-line-join')}"`;
  const lines = drawing.replace(/var\((--[a-z-]+)\)/g, (_, property: string) => valueOf(property));
  const shapes = isTurned ? `<g transform="matrix(-1 0 0 1 24 0)">${lines}</g>` : lines;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" ${stroke}>${shapes}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

function stylesOf(marker: string, level: number, valueOf: (property: string) => string): MarkerStyles {
  const number = NUMBERS[marker];
  if (number !== undefined) {
    return { [`--_list-number-${level}`]: number };
  }
  const drawing = DRAWINGS[marker];
  if (drawing === undefined) {
    return { [`--_list-bullet-${level}`]: JSON.stringify(`${marker}\u00A0\u00A0`) };
  }
  const isTurned = MIRRORED.has(marker) && valueOf('direction') === 'rtl';
  // A list whose marker is an empty text is still a list to a screen reader, which it may not be without a marker.
  return { [`--_list-bullet-${level}`]: '""', [`--_list-icon-${level}`]: pictureOf(drawing, isTurned, valueOf), [`--_list-drawn-${level}`]: '""' };
}

/** The custom properties for the setting `markers` of a list. The first entry is for the level of the list itself. */
export function markerStyles(markers: string, level: number, valueOf: (property: string) => string): MarkerStyles {
  const levels = markers.split(/\s+/).filter((marker) => marker !== '');
  return Object.fromEntries(levels.flatMap((marker, index) => Object.entries(stylesOf(marker, level + index, valueOf))));
}

/** The value of a property of the style of an element. */
export const valueOn =
  (host: HTMLElement) =>
  (property: string): string =>
    getComputedStyle(host).getPropertyValue(property).trim();

/** The lists around an element, the nearest first. */
export function listsAround(host: HTMLElement): readonly Element[] {
  const lists: Element[] = [];
  for (let list = host.parentElement?.closest(LISTS); list; list = list.parentElement?.closest(LISTS)) {
    lists.push(list);
  }
  return lists;
}

/** The level of a list with this many lists around it, from 1 to 3. */
export const levelOf = (around: readonly Element[]): number => Math.min(around.length + 1, DEEPEST);
