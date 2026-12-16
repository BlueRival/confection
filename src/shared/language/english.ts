// The texts of the library in English: every text a component shows or speaks, by its key. English is the language the library always has, and the
// last place a text is looked for. The keys are part of the interface of the library: an application changes a text, or gives it in its own
// language, by the same key. A part in braces, {count}, is a value the component puts in. A text with a count has a form for each plural rule of
// the language (Intl.PluralRules): "one" and "other" in English.
export const english = {
  clear: 'Clear',
  close: 'Close',
  loading: 'Loading',
  open: 'Open',
} as const;

/** The key of a text of the library. */
export type TextKey = keyof typeof english;
