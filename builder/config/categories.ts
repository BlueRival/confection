// The seven type categories. They sort the typefaces of the registry, and they pick the default icon set (config/icon-styles.ts). One file holds the
// list so the config section `type` and the icon sets can both read it without importing each other.

export const CATEGORIES = [
  'serif-oldstyle',
  'serif-transitional',
  'serif-slab',
  'sans-grotesque',
  'sans-humanist',
  'sans-geometric',
  'mono',
] as const;
