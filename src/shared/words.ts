// Words joined into a phrase. A part that is empty is left out, so a phrase reads right when the config gives no brand name:
// spaced('Search', '', 'Services') is "Search Services".
export const spaced = (...parts: readonly string[]): string => parts.filter((part) => part !== '').join(' ');
