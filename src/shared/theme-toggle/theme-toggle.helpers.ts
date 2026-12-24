// The choices of the theme toggle and what the browser storage holds for it.
import type { LibraryValues } from '../../generated/values';

/** The theme of a page that names none. */
export type DefaultTheme = LibraryValues['theme']['default'];
/** A theme that the user can choose. */
export type ThemeChoice = 'light' | 'dark' | 'system';

export const THEME_OPTIONS: readonly ThemeChoice[] = ['light', 'dark', 'system'];
/** The choice with this name, if it is one. */
export const themeNamed = (name: string | null): ThemeChoice | undefined => THEME_OPTIONS.find((value) => value === name);

// The choice that the page shows: the theme it names, or the one that a page has that names none.
export const pageTheme = (byDefault: DefaultTheme): ThemeChoice =>
  themeNamed(document.documentElement.dataset.theme ?? null) ?? (byDefault === 'dark' ? 'dark' : 'system');

// What the storage of the browser holds under a key, or null when the browser refuses the storage (private mode, a frame of another origin).
export const storedOrNull = (key: string): string | null => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

// Whether a value was stored. In a browser that refuses the storage the choice applies for this visit only.
export const isStored = (key: string, value: string): boolean => {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
};

// Sets the theme on the html element. A page of a library that is light by default follows the device when it names no theme, so "system" removes the
// name. A page of a library that is dark by default is dark then, so "system" is named.
export const applyTheme = (value: ThemeChoice, byDefault: DefaultTheme): void => {
  if (value === 'system' && byDefault === 'light') {
    document.documentElement.removeAttribute('data-theme');
  } else {
    document.documentElement.dataset.theme = value;
  }
};
