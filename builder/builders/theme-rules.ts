// Where the dark colors of a library apply, as CSS rules. Every stylesheet that has colors of both themes writes its dark rules through here, so they
// always hold in the same places. All of them are for screens: paper and PDF have the light colors.
import type { Config } from '../config/schema.ts';

/** The theme that a page has when it names none. */
export type DefaultTheme = Config['theme']['default'];

const DEVICE_IS_DARK = 'screen and (prefers-color-scheme: dark)';

// The attribute `data-theme` names the theme of a page: `light`, `dark`, or `system` for the setting of the device. A page without it has the setting
// of the device when the default is light, and is dark when the default is dark.
const PLACES: Readonly<Record<DefaultTheme, readonly (readonly [media: string, selector: string])[]>> = {
  light: [
    ['screen', '[data-theme="dark"]'],
    [DEVICE_IS_DARK, ':root:not([data-theme="light"])'],
  ],
  dark: [
    ['screen', ':is([data-theme="dark"], :root:not([data-theme]))'],
    [DEVICE_IS_DARK, ':root[data-theme="system"]'],
  ],
};

/** The dark rules of a stylesheet. `rules` gives them for a selector that is the page, or the part of it, that is dark. */
export const darkRules = (theme: DefaultTheme, rules: (selector: string) => string): string =>
  PLACES[theme].map(([media, selector]) => `@media ${media} {\n${rules(selector)}\n}\n`).join('\n');
