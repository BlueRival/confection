// The theme of the page: light, dark, or that of the device. A control of the page sets it and reads it with the two functions at the end.
import { values } from '../generated/values';
import type { LibraryValues } from '../generated/values';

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

/** The key under which the choice is kept in the browser, when the page names none. */
const STORAGE_KEY = 'cf-theme';

const inEffect = (theme: ThemeChoice): 'light' | 'dark' => {
  if (theme !== 'system') {
    return theme;
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

/**
 * Sets the theme of the page and keeps the choice in the browser, under `storageKey`. It then sends `cf-theme-change` on the document: `detail.value` is
 * the choice, and `detail.resolved` is `light` or `dark`, the theme in effect.
 */
export function setTheme(theme: ThemeChoice, storageKey = STORAGE_KEY): void {
  applyTheme(theme, values.theme.default);
  isStored(storageKey, theme);
  document.dispatchEvent(new CustomEvent('cf-theme-change', { detail: { value: theme, resolved: inEffect(theme) } }));
}

/** The choice of the theme: the one kept in the browser under `storageKey`, or else the one the page shows. It changes nothing. */
export function readTheme(storageKey = STORAGE_KEY): ThemeChoice {
  return themeNamed(storedOrNull(storageKey)) ?? pageTheme(values.theme.default);
}
