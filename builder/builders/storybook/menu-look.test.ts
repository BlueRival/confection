// The look of the browser of a library around the samples: its theme, its font, the chosen item of the menu, and the icon of the tab.
import { describe, expect, it } from 'vitest';
import type { LibraryDescription } from '../../boundaries/library-description.ts';
import { looksModule, menuStyles, tabIcon, titleOf } from './menu-look.ts';

const COLORS = [
  'color.background.brand',
  'color.background.surface-subtle',
  'color.background.surface',
  'color.background.canvas',
  'color.background.surface-sunken',
  'color.text.link',
  'color.text.link-hover',
  'color.text.primary',
  'color.text.secondary',
  'color.text.inverse',
  'color.text.on-brand',
  'color.border.default',
  'color.border.strong',
  'color.action.secondary.background-hover',
  'color.control.selected',
  'color.control.on-selected',
];
const FONT = '"DM Sans", sans-serif';

const token = (name: string, light: string, dark = light): LibraryDescription['tokens'][number] => ({
  name,
  property: `--x-${name.replaceAll('.', '-')}`,
  type: 'color',
  description: name,
  light: { value: light },
  dark: { value: dark },
});
const libraryWith = (corners: string, name?: string): LibraryDescription => ({
  prefix: 'x',
  ...(name !== undefined && { name }),
  baseClasses: { blocks: [], elements: [], variants: [] },
  icons: ['add'],
  tokens: [
    ...COLORS.map((color) => token(color, `light ${color}`, `dark ${color}`)),
    token('radius.control', corners),
    ...['text', 'mono', 'display'].map((font) => token(`font.family.${font}`, FONT)),
  ],
  palette: [],
  codeColors: [],
  items: [],
  examples: [],
});
const face = (family: string, style: string, letters: string): string =>
  `@font-face {\n  font-family: "${family}";\n  font-style: ${style};\n  src: url("./fonts/a/a-${style}-${letters}.woff2") format("woff2");\n}\n`;

describe('the look of the browser', () => {
  it('has the name of the brand, and a plain title when the config has no name', () => {
    expect(titleOf({ name: 'Orchard' })).toBe('Orchard component library');
    expect(titleOf({})).toBe('Component library');
  });

  it('takes the colors, the font and the corners of each theme from the tokens', () => {
    const text = looksModule(libraryWith('24px', 'Orchard'));
    expect(text).toMatch(/^export const LOOKS = /u);
    for (const part of ['light color.text.link', 'dark color.text.link', 'dark color.background.surface', 'DM Sans', 'Orchard component library']) {
      expect(text).toContain(part);
    }
    expect(text.match(/orderRadius"?: 24\b/gu)).toHaveLength(4);
  });

  it('names a token that the library does not have', () => {
    expect(() => looksModule({ ...libraryWith('4px'), tokens: [] })).toThrow('has no token');
  });
});

describe('the styles of the page of the menu', () => {
  const fonts = [
    face('DM Sans', 'normal', 'latin'),
    face('DM Sans', 'normal', 'latin-ext'),
    face('DM Sans', 'normal', 'greek'),
    face('DM Sans', 'italic', 'latin'),
    face('Poppins', 'normal', 'latin'),
  ].join('');

  it('hold the upright Latin faces of the text font, from the folder of the fonts', () => {
    const files = menuStyles(libraryWith('4px'), fonts).match(/url\("[^"]+/gu);
    expect(files).toEqual(['url("../fonts/a/a-normal-latin.woff2', 'url("../fonts/a/a-normal-latin-ext.woff2']);
  });

  it('give the chosen item the colors of a chosen control in each theme', () => {
    const styles = menuStyles(libraryWith('4px'), '');
    for (const theme of ['light', 'dark']) {
      expect(styles).toContain(`color: ${theme} color.control.on-selected;`);
      expect(styles).toContain(`background: ${theme} color.control.selected;`);
    }
  });
});

describe('the icon of the tab', () => {
  it.each([
    ['0px', '0'],
    ['4px', '4'],
    ['9999px', '16'],
  ])('has the corners of the brand: %s', (corners, drawn) => {
    expect(tabIcon(libraryWith(corners))).toContain(`rx="${drawn}"`);
  });

  it('has the first letter of the name on the brand color, safe for XML', () => {
    expect(tabIcon(libraryWith('4px', 'orchard'))).toContain('fill="light color.text.on-brand">O</text>');
    expect(tabIcon(libraryWith('4px', '<b>'))).toContain('>&lt;</text>');
    expect(tabIcon(libraryWith('4px'))).toContain('font-family="&quot;DM Sans&quot;, sans-serif"');
  });
});
