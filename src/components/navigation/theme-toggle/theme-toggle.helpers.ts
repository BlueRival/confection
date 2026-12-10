// The choices of the theme toggle and what the browser storage holds for it.
export const THEME_OPTIONS: readonly (readonly [string, string])[] = [['light', 'Light'], ['dark', 'Dark'], ['system', 'System']];
export const THEME_VALUES: readonly string[] = THEME_OPTIONS.map(([value]) => value);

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

// Sets the theme on the html element, and removes it for "system".
export const applyTheme = (value: string): void => {
  if (value === 'system') document.documentElement.removeAttribute('data-theme');
  else document.documentElement.dataset.theme = value;
};
