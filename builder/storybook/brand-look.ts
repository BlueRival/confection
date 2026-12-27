// The look of the browser of a library in one theme, as Storybook takes it. The build of the library writes both looks into the module looks.js.
import type { ThemeVarsPartial } from 'storybook/theming/create';
import { create } from 'storybook/theming/create';

export type BrandLook = ThemeVarsPartial;
export interface BrandLooks {
  readonly light: BrandLook;
  readonly dark: BrandLook;
}

// The mark on a theme that the library made. A theme without it is one that an application set.
const MARK = 'fromLibrary';

/** The theme of Storybook with the look of the library. */
export const themeOf = (looks: BrandLooks, chosen: string | undefined) => create(looks[chosen === 'dark' ? 'dark' : 'light'], { [MARK]: true });

/** Whether the library made this theme. */
export const isOurs = (theme: object | undefined): boolean => theme !== undefined && MARK in theme;
