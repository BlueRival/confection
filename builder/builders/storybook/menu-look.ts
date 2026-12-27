// The look of the browser of a library around the samples: the theme of the menu, the toolbar and the pages of documentation, the styles that a theme of
// Storybook cannot say, and the icon of the tab. All of it comes from the tokens in the description of the library. Decided here, without a file.
import type { LibraryDescription } from '../../boundaries/library-description.ts';
import { BuilderError } from '../../pipeline/builder-error.ts';
import type { BrandLook, BrandLooks } from '../../storybook/brand-look.ts';
import { literal } from './story-file.ts';

type Tokens = Pick<LibraryDescription, 'tokens'>;
type Theme = 'light' | 'dark';

function valueOf({ tokens }: Tokens, name: string, theme: Theme): string {
  const token = tokens.find((one) => one.name === name);
  if (token === undefined) {
    throw new BuilderError(`The library has no token ${name}, which the look of its component browser needs`);
  }
  return token[theme].value;
}

/** The title of the menu. */
export const titleOf = ({ name }: Pick<LibraryDescription, 'name'>): string =>
  name === undefined ? 'Component library' : `${name} component library`;

function lookOf(library: LibraryDescription, theme: Theme): BrandLook {
  const color = (name: string): string => valueOf(library, `color.${name}`, theme);
  const [corners, text, line] = [Number.parseFloat(valueOf(library, 'radius.control', theme)), color('text.primary'), color('border.default')];
  return {
    base: theme,
    brandTitle: titleOf(library),
    brandTarget: '_self',
    colorPrimary: color('background.brand'),
    colorSecondary: color('text.link'),
    appBg: color('background.surface-subtle'),
    appContentBg: color('background.surface'),
    appPreviewBg: color('background.canvas'),
    appHoverBg: color('action.secondary.background-hover'),
    appBorderColor: line,
    appBorderRadius: corners,
    fontBase: valueOf(library, 'font.family.text', theme),
    fontCode: valueOf(library, 'font.family.mono', theme),
    textColor: text,
    textInverseColor: color('text.inverse'),
    textMutedColor: color('text.secondary'),
    barTextColor: color('text.secondary'),
    barHoverColor: color('text.link-hover'),
    barSelectedColor: color('text.link'),
    barBg: color('background.surface'),
    buttonBg: color('background.surface'),
    buttonBorder: line,
    booleanBg: color('background.surface-sunken'),
    booleanSelectedBg: color('background.surface'),
    inputBg: color('background.surface'),
    inputBorder: color('border.strong'),
    inputTextColor: text,
    inputBorderRadius: corners,
  };
}

/** The module with the look of the browser in both themes. */
export function looksModule(library: LibraryDescription): string {
  const looks: BrandLooks = { light: lookOf(library, 'light'), dark: lookOf(library, 'dark') };
  return `export const LOOKS = ${literal(looks)};\n`;
}

// The font of the menu: the upright faces with Latin letters of the text font. Storybook writes them into the page of the menu, so the others stay out.
function menuFaces(fonts: string, stack: string): readonly string[] {
  const family = stack.replace(/,.*$/u, '');
  return Array.from(fonts.matchAll(/@font-face \{[^}]*\}/gu), ([face]) => face)
    .filter((face) => face.includes(`font-family: ${family};`) && face.includes('font-style: normal;') && /-latin(?:-ext)?\.woff2"/u.test(face))
    .map((face) => face.replace('url("./', 'url("../'));
}

// What the theme of Storybook cannot say of an item of the menu: the color of its icon, and the colors and corners of the chosen one. Storybook writes the
// chosen item in white on the link color, and a brand may need dark text there.
const menuItems = (library: LibraryDescription, theme: Theme): string => {
  const value = (name: string): string => valueOf(library, name, theme);
  const item = `:root[data-menu-theme='${theme}'] .sidebar-container .sidebar-item`;
  const chosen = `${item}[data-selected='true']`;
  return `${item} svg[type] {
  color: ${value('color.text.link')};
}
${chosen},
${chosen} svg[type] {
  color: ${value('color.control.on-selected')};
}
${chosen}::before {
  border-radius: ${value('radius.control')};
  background: ${value('color.control.selected')};
}`;
};

/** The styles of the page of the menu. `fonts` is the sheet with the font faces of the library. */
export const menuStyles = (library: LibraryDescription, fonts: string): string =>
  `${[...menuFaces(fonts, valueOf(library, 'font.family.text', 'light')), menuItems(library, 'light'), menuItems(library, 'dark')].join('\n')}\n`;

const escaped = (text: string): string => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const ICON_SIZE = 32;

/** The icon of the tab: the first letter of the title on the brand color, with the corners of a button. */
export function tabIcon(library: LibraryDescription): string {
  const value = (name: string): string => escaped(valueOf(library, name, 'light'));
  const corners = Math.min(Number.parseFloat(value('radius.control')), ICON_SIZE / 2);
  const letter = titleOf(library)
    .toUpperCase()
    .replace(/(?<=^.).*$/su, '');
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${ICON_SIZE}" height="${ICON_SIZE}" viewBox="0 0 ${ICON_SIZE} ${ICON_SIZE}">`,
    `  <rect width="${ICON_SIZE}" height="${ICON_SIZE}" rx="${corners}" fill="${value('color.background.brand')}"/>`,
    `  <text x="16" y="23" text-anchor="middle" font-family="${value('font.family.display')}" font-size="20" font-weight="700" fill="${value('color.text.on-brand')}">${escaped(letter)}</text>`,
    '</svg>',
    '',
  ].join('\n');
}

/** The module that Storybook loads in the page of the menu. */
export const MANAGER = `import './menu.css';
import { LOOKS } from './looks.js';
import { showMenu } from './menu.js';

showMenu(LOOKS);
`;
