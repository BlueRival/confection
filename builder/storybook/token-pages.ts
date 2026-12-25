// Draws the pages of the tokens and of the icons. Every drawing reads the custom property of its token, so it follows the light and the dark theme.
import type { Drawing, TokenPage, TokenRow } from '../builders/storybook/token-stories.ts';
import { make, styled } from './dom.ts';

const drawn = (styles: Readonly<Record<string, string>>): HTMLElement => styled(make('span', 'browser-drawing'), styles);

const OUTLINE = '1px solid currentColor';
const DRAWINGS: Readonly<Record<Drawing, ((value: string, row: TokenRow) => HTMLElement | undefined) | undefined>> = {
  color: (value) => drawn({ background: value }),
  length: (value, { light }) => (light.endsWith('px') ? drawn({ width: value, background: 'currentColor', border: '0' }) : undefined),
  corner: (value) => drawn({ 'border-radius': value, border: OUTLINE }),
  line: (value, { light }) =>
    light.endsWith('px') ? drawn({ height: '0', border: '0', 'border-top': `${value} solid currentColor` }) : drawn({ background: value }),
  shadow: (value) => drawn({ 'box-shadow': value }),
  text: undefined,
  value: undefined,
};

function rowOf(row: TokenRow, drawing: Drawing): HTMLElement {
  const picture = DRAWINGS[drawing]?.(`var(${row.property})`, row);
  const value = row.light === row.dark ? row.light : `Light: ${row.light}\nDark: ${row.dark}`;
  return make(
    'tr',
    '',
    ...(DRAWINGS[drawing] === undefined ? [] : [make('td', '', ...(picture === undefined ? [] : [picture]))]),
    make('td', '', make('code', '', row.property)),
    make('td', 'browser-value', value),
    make('td', '', row.description),
  );
}

const TEXT = 'The quick brown fox jumps over the lazy dog';
const STYLE_PARTS = ['font-family', 'font-weight', 'font-size', 'letter-spacing', 'line-height', 'text-transform', 'font-variant-numeric'];

// A style of text on a line of its own, drawn with its tokens.
const specimen = (start: string): HTMLElement =>
  make(
    'div',
    'browser-specimen',
    make('code', '', `${start}-*`),
    styled(make('div', '', TEXT), Object.fromEntries(STYLE_PARTS.map((part) => [part, `var(${start}-${part})`]))),
  );

/** The page of one kind of token: the styles of text when it has any, then a table of every token. */
export function showTokens({ drawing, rows, styles }: TokenPage): HTMLElement {
  const headings = [...(DRAWINGS[drawing] === undefined ? [] : ['Looks like']), 'CSS property', 'Value', 'Used for'];
  return make(
    'div',
    'browser-page',
    ...styles.map(specimen),
    make(
      'table',
      'browser-table',
      make('thead', '', make('tr', '', ...headings.map((heading) => make('th', '', heading)))),
      make('tbody', '', ...rows.map((row) => rowOf(row, drawing))),
    ),
  );
}

/** The page of the icons: each icon above its name. */
export const showIcons = ({ prefix, icons }: { readonly prefix: string; readonly icons: readonly string[] }): HTMLElement =>
  make(
    'div',
    'browser-page browser-icons',
    ...icons.map((name) => make('figure', '', make('span', `${prefix}-icon ${prefix}-icon-${name}`), make('figcaption', '', name))),
  );
